// Street data for the Cobrinha no mapa game (public/cobrinha-no-mapa.html).
// The browser asks here first: the server tries the public Overpass mirrors, then the
// official OpenStreetMap API, and Vercel's CDN caches each answer, so a busy Overpass
// mirror no longer breaks the game. Answer shape: Overpass "out geom" JSON plus `src`.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const HW =
  /^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|pedestrian|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$/;
const UA = "cobrinha-no-mapa/3 (portfolio game; vercel)";
const MIRRORS = [
  "https://overpass-api.de/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];

type BB = { s: number; w: number; n: number; e: number };
type Way = { type: "way"; id: number; tags: Record<string, string>; nodes: number[]; geometry: { lat: number; lon: number }[] };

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
  const q = `[out:json][timeout:20];way["highway"~"${HW.source}"](${bb.s},${bb.w},${bb.n},${bb.e});out geom;`;
  const r = await get(url, {
    method: "POST",
    body: "data=" + encodeURIComponent(q),
    headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": UA },
  }, 15000);
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  if (d.remark && /error|timed out|runtime|rate|memory/i.test(d.remark)) throw new Error(String(d.remark).slice(0, 80));
  const ways = (d.elements || []).filter((x: Way) => x.type === "way" && x.nodes && x.geometry && x.geometry.length > 1);
  if (!ways.length) throw new Error("resposta vazia");
  return ways;
}

async function osmApi(bb: BB, depth = 0): Promise<Way[]> {
  const url = `https://api.openstreetmap.org/api/0.6/map.json?bbox=${bb.w},${bb.s},${bb.e},${bb.n}`;
  const r = await get(url, { headers: { "User-Agent": UA, Accept: "application/json" } }, 25000);
  if (r.status === 400 && depth === 0) {
    // too many nodes: split the area in four and merge
    const ms = (bb.s + bb.n) / 2, mw = (bb.w + bb.e) / 2;
    const parts = await Promise.all([
      { s: bb.s, w: bb.w, n: ms, e: mw }, { s: bb.s, w: mw, n: ms, e: bb.e },
      { s: ms, w: bb.w, n: bb.n, e: mw }, { s: ms, w: mw, n: bb.n, e: bb.e },
    ].map((p) => osmApi(p, 1)));
    const seen = new Set<number>();
    return parts.flat().filter((w) => (seen.has(w.id) ? false : (seen.add(w.id), true)));
  }
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const nodes = new Map<number, { lat: number; lon: number }>();
  for (const x of d.elements || []) if (x.type === "node") nodes.set(x.id, { lat: x.lat, lon: x.lon });
  const ways: Way[] = [];
  for (const x of d.elements || []) {
    if (x.type !== "way" || !x.tags || !HW.test(x.tags.highway || "")) continue;
    const ids = (x.nodes as number[]).filter((id) => nodes.has(id));
    const geometry = ids.map((id) => nodes.get(id)!);
    const tags: Record<string, string> = { highway: x.tags.highway };
    if (x.tags.area) tags.area = x.tags.area;
    if (ids.length > 1) ways.push({ type: "way", id: x.id, tags, nodes: ids, geometry });
  }
  return ways;
}

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const bb = { s: +p.get("s")!, w: +p.get("w")!, n: +p.get("n")!, e: +p.get("e")! };
  const bad = Object.values(bb).some((v) => !Number.isFinite(v)) || bb.n <= bb.s || bb.e <= bb.w ||
    bb.n - bb.s > 0.06 || bb.e - bb.w > 0.08 || Math.abs(bb.s) > 85 || Math.abs(bb.n) > 85;
  if (bad) return Response.json({ error: "área inválida" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  const why: string[] = [];
  for (const m of MIRRORS) {
    try {
      const elements = await overpass(m, bb);
      return done(elements, m.split("/")[2], why);
    } catch (e) {
      why.push(m.split("/")[2] + ": " + (e as Error).message);
    }
  }
  try {
    return done(await osmApi(bb), "api.openstreetmap.org", why);
  } catch (e) {
    why.push("api.openstreetmap.org: " + (e as Error).message);
  }
  return Response.json({ error: why.join(" / ") }, { status: 502, headers: { "Cache-Control": "no-store" } });
}

function done(elements: Way[], src: string, why: string[]) {
  return Response.json({ src, tried: why, elements }, {
    headers: { "Cache-Control": "public, s-maxage=604800, stale-while-revalidate=86400" },
  });
}
