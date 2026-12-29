import type { APIRoute } from "astro";

// Tells the cookie popup which version to show. In these places analytics needs a yes first,
// so the popup asks. Everywhere else it is a notice and the visitor can turn analytics off.
// Vercel adds the country of the request; nothing is stored or logged here.
export const prerender = false;

const ASK_FIRST = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU",
  "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
  // European territories with their own country code.
  "AX", "GF", "GP", "MQ", "MF", "RE", "YT", "GG", "JE", "IM", "GI",
]);

export const GET: APIRoute = ({ request }) => {
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  const region = request.headers.get("x-vercel-ip-country-region")?.toUpperCase();
  // An unknown country gets the careful version.
  const ask = !country || ASK_FIRST.has(country) || (country === "CA" && region === "QC");
  return new Response(JSON.stringify({ ask }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
};
