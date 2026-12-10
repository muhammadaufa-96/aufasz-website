import { NextResponse, type NextRequest } from "next/server";

/**
 * Language routing.
 *  - "/..."     → English, rewritten internally to "/en/..."
 *  - "/ms/..."  → Bahasa Malaysia, served as-is
 *  - "/en/..."  → permanent redirect to the clean English URL (one canonical URL per page)
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/ms" || pathname.startsWith("/ms/")) return NextResponse.next();

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (logos, favicon, sitemap.xml, robots.txt).
  matcher: ["/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
};
