import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const { pathname, origin } = request.nextUrl;
  const hasToken = !!request.cookies.get('operational_dashboard_access_token')
    ?.value;

  if (pathname === '/logout') {
    const res = NextResponse.rewrite(new URL('/login', request.url));
    res.cookies.delete('operational_dashboard_access_token');
    return res;
  }

  if (!hasToken && pathname !== '/login')
    return NextResponse.redirect(new URL('/login', origin));
  if (hasToken && pathname === '/login')
    return NextResponse.redirect(new URL('/', origin));

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|images|favicon.ico).*)',
  ],
};
