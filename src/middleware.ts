import { NextRequest, NextResponse } from 'next/server'
import {getToken, JWT} from 'next-auth/jwt'

const PUBLIC_URLS: string[] = ['/login', '/register', '/api/auth'];

function checkPublicUrls(request: NextRequest, urls: string[]) {
    return urls
        .filter((url) => request.nextUrl.pathname.startsWith(url))
        .some((url) => url)
}

export async function middleware(request: NextRequest) {
    const token: JWT | null = await getToken({ req: request })

    if (checkPublicUrls(request, PUBLIC_URLS)) {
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