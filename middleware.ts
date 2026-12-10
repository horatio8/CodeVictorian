import { NextResponse, type NextRequest } from "next/server"

// Holding mode: only "/" (logo page) and static files are served. The Stripe
// webhook stays live so existing recurring donations keep being processed;
// every other API returns 404 and every other path redirects to "/".
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname === "/" || pathname === "/api/stripe-webhook") return NextResponse.next()
  if (pathname.startsWith("/api/")) {
    return new NextResponse("Not found", { status: 404 })
  }
  return NextResponse.redirect(new URL("/", req.url), 307)
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.png).*)"],
}
