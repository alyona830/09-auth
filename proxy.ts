import { NextResponse, type NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { checkSession } from '@/lib/api/serverApi';

const privateRoutes = ['/notes', '/profile'];
const publicRoutes = ['/sign-in', '/sign-up'];

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPrivateRoute = privateRoutes.some((route) => pathname.startsWith(route));
  const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route));

  if (!isPrivateRoute && !isPublicRoute) {
    return NextResponse.next();
  }

  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  const refreshToken = cookieStore.get('refreshToken')?.value;

  let isAuthenticated = false;
  let refreshedCookies: string[] = [];

  // With a valid access token the session is active; with only a refresh
  // token the session check renews the tokens and returns them in
  // Set-Cookie headers, which are forwarded to the browser below.
  if (accessToken || refreshToken) {
    try {
      const sessionResponse = await checkSession();
      isAuthenticated = Boolean(sessionResponse.data?.success);

      const setCookieHeader = sessionResponse.headers['set-cookie'];
      if (setCookieHeader) {
        refreshedCookies = Array.isArray(setCookieHeader) ? setCookieHeader : [setCookieHeader];
      }
    } catch {
      isAuthenticated = false;
    }
  }

  function withRefreshedCookies(response: NextResponse): NextResponse {
    for (const cookie of refreshedCookies) {
      response.headers.append('set-cookie', cookie);
    }
    return response;
  }

  if (isPrivateRoute && !isAuthenticated) {
    return withRefreshedCookies(NextResponse.redirect(new URL('/sign-in', request.url)));
  }

  if (isPublicRoute && isAuthenticated) {
    return withRefreshedCookies(NextResponse.redirect(new URL('/', request.url)));
  }

  return withRefreshedCookies(NextResponse.next());
}

export const config = {
  matcher: ['/notes/:path*', '/profile/:path*', '/sign-in', '/sign-up'],
};
