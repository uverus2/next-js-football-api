import { NextRequest, NextResponse } from 'next/server'
import {getToken, JWT} from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
    const token: JWT | null = await getToken({ req: request })

    if (request.nextUrl.pathname.startsWith('/api/auth') || 
        request.nextUrl.pathname.startsWith('/login')) {
        return NextResponse.next()
    }

    if (!token) {
        return NextResponse.redirect(new URL('/login', request.url))
    }
    
    return NextResponse.next()
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)'],
}