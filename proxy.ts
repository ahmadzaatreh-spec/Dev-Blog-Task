import { NextRequest, NextResponse } from "next/server";

import { SESSION_COOKIE_NAME } from "@/lib/session-config";

export function proxy(request: NextRequest) {
  const token = request.cookies.get(
    SESSION_COOKIE_NAME
  )?.value;

  if (!token) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/posts/:path*",
    "/profile/:path*",
    "/admin/:path*",
  ],
};