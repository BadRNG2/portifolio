// Gives the Cobrinha no mapa game (public/cobrinha-no-mapa.html) the Google Maps key
// from the GOOGLE_MAPS_API_KEY environment variable, so the key never lives in the repo.
// The browser still sends this key to Google, so restrict it to this site's domain in Google Cloud.
export const dynamic = "force-dynamic";

export function GET() {
  const key = process.env.GOOGLE_MAPS_API_KEY ?? "";
  return Response.json({ key }, { headers: { "Cache-Control": "no-store" } });
}
