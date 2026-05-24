import { NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  // Only activate in production Vercel deployments
  const isProduction = process.env.VERCEL_ENV === "production" || process.env.NODE_ENV === "production"
  const maintenanceMode = isProduction && process.env.MAINTENANCE_MODE === "TRUE"

  if (!maintenanceMode) {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl

  // Allow the maintenance page itself and all static assets to pass through
  if (
    pathname === "/maintenance.html" ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/static/") ||
    pathname.startsWith("/images/") ||
    pathname.startsWith("/api/") ||
    pathname.match(/\.(ico|png|jpg|jpeg|svg|gif|webp|css|js|woff|woff2|ttf)$/)
  ) {
    return NextResponse.next()
  }

  // Rewrite all other requests to the maintenance page
  const maintenanceUrl = new URL("/maintenance.html", request.url)
  return NextResponse.rewrite(maintenanceUrl)
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:ico|png|jpg|jpeg|svg|gif|webp)).*)",
  ],
}
