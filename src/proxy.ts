import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  // Check whether the Better Auth session cookie exists.
  const hasSessionCookie = request.cookies
    .getAll()
    .some((cookie) => cookie.name.endsWith("session_token"));

  if (!hasSessionCookie) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
