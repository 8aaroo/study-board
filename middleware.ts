import { NextRequest, NextResponse } from "next/server";
import { COOKIE, sessionValue, safeEqual } from "./lib/auth";

export async function middleware(req: NextRequest) {
  try {
    const passcode = process.env.BOARD_PASSCODE;
    if (!passcode) {
      // Fail closed in production: no passcode set means nobody gets in.
      if (process.env.NODE_ENV === "production" && process.env.DEMO !== "1") {
        return new NextResponse("BOARD_PASSCODE is not set in Vercel.", { status: 503 });
      }
      return NextResponse.next();
    }
    const cookie = req.cookies.get(COOKIE)?.value ?? "";
    if (cookie && safeEqual(cookie, await sessionValue(passcode))) return NextResponse.next();

    if (req.nextUrl.pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/login", req.url));
  } catch (e) {
    // Never let a failure open the board: show a locked error instead.
    console.error("middleware error", e);
    return new NextResponse("Study Board sign-in check failed. See Vercel logs.", { status: 500 });
  }
}

export const config = {
  matcher: ["/((?!login|api/login|_next/static|_next/image|favicon.ico|icon.svg|manifest.webmanifest|robots.txt).*)"],
};
