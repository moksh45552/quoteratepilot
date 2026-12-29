export function GET() {
  return Response.json(
    { status: "ok", service: "QuoteRatePilot" },
    {
      headers: {
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "no-store",
      },
    },
  );
}
