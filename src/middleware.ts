import { type NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
    const path = req.nextUrl.pathname;
    const publicPaths = ["/login", "/signup", "/verifyEmail", "/forgotPassword", "/resetPassword"];
    const isPublicPath = publicPaths.includes(path);

    const token = req.cookies.get("token")?.value || "";

    if (isPublicPath && token) {
        return NextResponse.redirect(new URL("/", req.nextUrl));
    }

    if (!isPublicPath && !token) {
        return NextResponse.redirect(new URL("/login", req.nextUrl));
    }
}

export const config = {
    matcher: [
        "/",
        "/profile",
        "/profile/:path*",
        "/login",
        "/signup",
        "/verifyEmail",
        "/forgotPassword",
        "/resetPassword"
    ]
}