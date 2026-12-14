// Buildings, parks and water for the 3D snake page (public/cobrinha-3d.html).
// Same idea as /api/streets: Overpass mirrors first, then the official OpenStreetMap API,
// and Vercel's CDN caches each answer for a week. Answer shape: Overpass "out geom" JSON
// (ways only, closed outlines, tags trimmed to what the 3D scene uses) plus `src`.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const UA = "cobrinha-no-mapa/3 (portfolio game; vercel)";
const MIRRORS = [
  "https://overpass-api.de/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
const KEEP = ["building", "height", "min_height", "building:levels", "building:min_level", "leisure", "landuse", "natural", "water"];
const PARK_LEISURE = /^(park|garden|pitch|playground|nature_reserve)$/;
const PARK_LANDUSE = /^(grass|forest|recreation_ground|village_green|meadow|cemetery|reservoir|basin)$/;
const NATURAL = /^(water|wood|scrub|grassland)$/;

type BB = { s: number; w: number; n: number; e: number };
type Pt = { lat: number; lon: number };
type Way = { type: "way"; id: number; tags: Record<string, string>; geometry: Pt[] };

function wanted(t: Record<string, string> | undefined) {
  if (!t) return false;
  return !!(t.building && t.building !== "no") || PARK_LEISURE.test(t.leisure || "") ||
    PARK_LANDUSE.test(t.landuse || "") || NATURAL.test(t.natural || "");
}
function trim(id: number, tags: Record<string, string>, geometry: Pt[]): Way | null {
  if (geometry.length < 4) return null;
  const a = geometry[0], b = geometry[geometry.length - 1];
  if (a.lat !== b.lat || a.lon !== b.lon) return null; // only closed outlines
  const t: Record<string, string> = {};
  for (const k of KEEP) if (tags[k]) t[k] = String(tags[k]).slice(0, 24);
  const r = (v: number) => Math.round(v * 1e7) / 1e7;
  return { type: "way", id, tags: t, geometry: geometry.map((p) => ({ lat: r(p.lat), lon: r(p.lon) })) };
}

async function get(url: string, init: RequestInit, ms: number) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: ctl.signal, cache: "no-store" });
  } finally {
    clearTimeout(t);
  }
}

async function overpass(url: string, bb: BB): Promise<Way[]> {
  const b = `(${bb.s},${bb.w},${bb.n},${bb.e})`;
  const q = `[out:json][timeout:25];(way["building"]${b};way["leisure"~"${PARK_LEISURE.source}"]${b};` +
    `way["landuse"~"${PARK_LANDUSE.source}"]${b};way["natural"~"${NATURAL.source}"]${b};);out tags geom;`;
  const r = await get(url, {
    method: "POST",
    body: "data=" + encodeURIComponent(q),
    headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": UA },
  }, 20000);
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  if (d.remark && /error|timed out|runtime|rate|memory/i.test(d.remark)) throw new Error(String(d.remark).slice(0, 80));
  const ways: Way[] = [];
  for (const x of d.elements || []) {
    if (x.type !== "way" || !x.geometry || !wanted(x.tags)) continue;
    const w = trim(x.id, x.tags, x.geometry);
    if (w) ways.push(w);
  }
  return ways;
}

async function osmApi(bb: BB, depth = 0): Promise<Way[]> {
  const url = `https://api.openstreetmap.org/api/0.6/map.json?bbox=${bb.w},${bb.s},${bb.e},${bb.n}`;
  const r = await get(url, { headers: { "User-Agent": UA, Accept: "application/json" } }, 25000);
  if (r.status === 400 && depth < 2) {
    // too many nodes: split the area in four and merge
    const ms = (bb.s + bb.n) / 2, mw = (bb.w + bb.e) / 2;
    const parts = await Promise.all([
      { s: bb.s, w: bb.w, n: ms, e: mw }, { s: bb.s, w: mw, n: ms, e: bb.e },
      { s: ms, w: bb.w, n: bb.n, e: mw }, { s: ms, w: mw, n: bb.n, e: bb.e },
    ].map((p) => osmApi(p, depth + 1)));
    const seen = new Set<number>();
    return parts.flat().filter((w) => (seen.has(w.id) ? false : (seen.add(w.id), true)));
  }
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const nodes = new Map<number, Pt>();
  for (const x of d.elements || []) if (x.type === "node") nodes.set(x.id, { lat: x.lat, lon: x.lon });
  const ways: Way[] = [];
  for (const x of d.elements || []) {
    if (x.type !== "way" || !wanted(x.tags)) continue;
    const ids = (x.nodes as number[]);
    if (!ids.every((id) => nodes.has(id))) continue; // outline cut by the box edge
    const w = trim(x.id, x.tags, ids.map((id) => nodes.get(id)!));
    if (w) ways.push(w);
  }
  return ways;
}

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const bb = { s: +p.get("s")!, w: +p.get("w")!, n: +p.get("n")!, e: +p.get("e")! };
  const bad = Object.values(bb).some((v) => !Number.isFinite(v)) || bb.n <= bb.s || bb.e <= bb.w ||
    bb.n - bb.s > 0.03 || bb.e - bb.w > 0.04 || Math.abs(bb.s) > 85 || Math.abs(bb.n) > 85;
  if (bad) return Response.json({ error: "área inválida" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  const why: string[] = [];
  let empty = "";
  for (const m of MIRRORS) {
    try {
      const ways = await overpass(m, bb);
      if (ways.length) return done(ways, m.split("/")[2], why);
      empty = empty || m.split("/")[2]; // busy mirrors sometimes answer empty: ask the next one
      why.push(m.split("/")[2] + ": vazio");
    } catch (e) {
      why.push(m.split("/")[2] + ": " + (e as Error).message);
    }
  }
  try {
    return done(await osmApi(bb), "api.openstreetmap.org", why);
  } catch (e) {
    why.push("api.openstreetmap.org: " + (e as Error).message);
  }
  if (empty) return done([], empty, why);
  return Response.json({ error: why.join(" / ") }, { status: 502, headers: { "Cache-Control": "no-store" } });
}

function done(elements: Way[], src: string, why: string[]) {
  // an empty answer is valid here (fields, new areas), but cache it only for a day
  const age = elements.length ? 604800 : 86400;
  return Response.json({ src, tried: why, elements }, {
    headers: { "Cache-Control": `public, s-maxage=${age}, stale-while-revalidate=86400` },
  });
}
