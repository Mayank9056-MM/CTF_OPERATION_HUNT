import { NextResponse } from "next/server";
import { verifyTokenEdge } from "./lib/verifyToken";

export async function proxy(req) {
  const token = req.cookies.get("token")?.value;
  const { pathname } = req.nextUrl;

  const publicRoutes = ["/login", "/register", "/", "/extra/login-page"];

  const isPublic = publicRoutes.includes(pathname);

  const decoded = token ? await verifyTokenEdge(token) : null;
  const isLoggedIn = !!decoded;

  console.log("[proxy] Path:", pathname);
  console.log("[proxy] LoggedIn:", isLoggedIn);

  // 🔒 If NOT logged in → block protected pages
  if (!isLoggedIn && !isPublic) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 🔁 If logged in → prevent visiting login/register
  // if (isLoggedIn && isPublic && pathname !== "/dashboard") {
  //   return NextResponse.redirect(new URL("/dashboard", req.url));
  // }

  if (isLoggedIn && (pathname === "/login" || pathname === "/register" || pathname === "/")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico).*)"],
};
