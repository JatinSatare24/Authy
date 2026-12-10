import { NextRequest, NextResponse } from "next/server"
import { auth } from "./auth"

export async function proxy(request: NextRequest) {

    const session = await auth()
    const protectedRoutes = ['/dashboard', '/api/dashboard']

    const isProtectedRoute = protectedRoutes.some((route) => (
        request.nextUrl.pathname.startsWith(route)
    ))

    if (isProtectedRoute && !session) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/api/dashboard/:path*']
}