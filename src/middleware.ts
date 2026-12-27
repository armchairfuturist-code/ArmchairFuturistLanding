import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

/**
 * Force HTTPS at the app layer. Cloudflare serves the apex over HTTP with
 * a 200 today (HSTS header present, but no redirect), so browsers without
 * cached HSTS load the page in plaintext on first visit. Redirect 308
 * whenever the edge reports http, via x-forwarded-proto or the URL itself.
 * Local dev hosts stay on http so audits and dev servers keep working.
 */
export function middleware(request: NextRequest) {
  if (LOCAL_HOSTS.has(request.nextUrl.hostname)) {
    return NextResponse.next();
  }
  // Canonical host: www returns 200 today (with an apex canonical) and www URLs
  // already earn impressions in GSC. Consolidate in one 308 hop preserving path
  // and query so http://www and https://www never split signals from the apex.
  if (request.nextUrl.hostname.toLowerCase() === "www.thearmchairfuturist.com") {
    const url = request.nextUrl.clone();
    url.hostname = "thearmchairfuturist.com";
    url.protocol = "https:";
    return NextResponse.redirect(url, 308);
  }
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const isHttp = proto ? proto === "http" : request.nextUrl.protocol === "http:";
  if (!isHttp) {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.protocol = "https:";
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
