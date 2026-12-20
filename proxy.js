import { NextResponse } from "next/server";
import { verifyTokenEdge } from "./lib/verifyToken";

const PUBLIC_ROUTES = new Set([
  "/",
  "/login",
  "/register",
  "/rules",
  "/extra/login-page",
]);

const STATIC_PUBLIC_PATHS = new Set([
  "/icon.svg",
  "/favicon.ico",
  "/apple-icon.png",
  "/logo.png",
  "/logo-mark.svg",
  "/logo-lockup.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/og-image.png",
  "/manifest.webmanifest",
  "/robots.txt",
  "/sitemap.xml",
]);

export async function proxy(req) {
  const { pathname } = req.nextUrl;

  // Always route legacy /uploads/* URLs through the auth + unlock-gated file API
  if (pathname.startsWith("/uploads/")) {
    const filename = pathname.slice("/uploads/".length);
    return NextResponse.rewrite(new URL(`/api/files/${filename}`, req.url));
  }

  // Allow brand/SEO assets and metadata endpoints publicly
  if (STATIC_PUBLIC_PATHS.has(pathname)) {
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;
  const isPublic = PUBLIC_ROUTES.has(pathname);

  const decoded = token ? await verifyTokenEdge(token) : null;
  const isLoggedIn = Boolean(decoded);

  // If NOT logged in → block protected pages
  if (!isLoggedIn && !isPublic) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // If logged in → redirect away from guest-only entry pages
  if (
    isLoggedIn &&
    (pathname === "/login" || pathname === "/register" || pathname === "/")
  ) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|manifest.webmanifest|robots.txt|sitemap.xml).*)",
  ],
};
