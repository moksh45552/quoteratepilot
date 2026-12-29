import { NextResponse, type NextRequest } from "next/server";
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (
    path.startsWith("/api/") ||
    path.startsWith("/opengraph-image") ||
    path.startsWith("/_next/") ||
    path.includes(".")
  )
    return NextResponse.next();
  if (path !== "/" && !path.endsWith("/")) {
    const url = request.nextUrl.clone();
    url.pathname = path + "/";
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
