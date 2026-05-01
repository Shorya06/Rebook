import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const protectedRoutes = ['/dashboard', '/sell', '/exchange', '/add-book']
const authRoutes = ['/login', '/register', '/forgot-password']

const secretKey = process.env.SESSION_SECRET || 'super-secret-key-rebook-dev'
const encodedKey = new TextEncoder().encode(secretKey)

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname
  const isProtectedRoute = protectedRoutes.some(route => path.startsWith(route))
  const isAuthRoute = authRoutes.includes(path)

  const cookie = request.cookies.get('session')?.value
  let sessionPayload = null

  if (cookie) {
    try {
      const { payload } = await jwtVerify(cookie, encodedKey, {
        algorithms: ['HS256'],
      })
      sessionPayload = payload
    } catch (error) {
      sessionPayload = null
    }
  }

  if (isProtectedRoute && !sessionPayload?.userId) {
    return NextResponse.redirect(new URL('/login', request.nextUrl))
  }

  if (isAuthRoute && sessionPayload?.userId) {
    return NextResponse.redirect(new URL('/dashboard', request.nextUrl))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
