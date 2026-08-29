import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isMobile(userAgent: string) {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const ua = request.headers.get("user-agent") || "";
  const mobile = isMobile(ua);

  // /intake-form → desktop redirects to /?intake=true, mobile stays
  if (pathname === "/intake-form" && !mobile) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.searchParams.set("intake", "true");
    return NextResponse.redirect(url);
  }

  // /?intake=true on mobile → redirect to /intake-form
  if (request.nextUrl.searchParams.get("intake") === "true" && mobile) {
    const url = request.nextUrl.clone();
    url.pathname = "/intake-form";
    url.searchParams.delete("intake");
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/intake-form", "/"],
};
