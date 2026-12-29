import { publicURLs } from "../../lib/publicPages";
export const dynamic = "force-static";
export function GET() {
  const entries = [...publicURLs.values()]
    .map((url) => "<url><loc>" + url + "</loc></url>")
    .join("");
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      entries +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
}
