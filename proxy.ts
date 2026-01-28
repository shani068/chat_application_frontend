import { NextRequest, NextResponse } from 'next/server';

/**
 * Check if user has a session cookie (optimistic check)
 */
function hasSessionCookie(request: NextRequest): boolean {
  // Better Auth default cookie name: better-auth.session_token
  // Change this if you customized the cookie name in your Better Auth config
  const sessionCookie = request.cookies.get('better-auth.session_token');
  return !!sessionCookie?.value;
}


export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = hasSessionCookie(request);

  // ========================================
  // CUSTOMIZE: Define your auth routes (public - no auth required)
  // ========================================
  const isAuthRoute = pathname.startsWith('/auth');

  // ========================================
  // CUSTOMIZE: Define your protected routes (require authentication)
  // ========================================
  const isProtectedRoute = !isAuthRoute && (
                          pathname === '/' ||
                          pathname.startsWith('/chat') ||
                          pathname.startsWith('/profile') ||
                          pathname.startsWith('/settings'));

  // Redirect unauthenticated users from protected routes
  if (isProtectedRoute && !hasSession) {
    const loginUrl = new URL('/auth/login', request.url);
    // Preserve the intended destination for post-login redirect
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users away from auth pages
  if (isAuthRoute && hasSession) {
    // Check if there's a callback URL to redirect to after login
    const callbackUrl = request.nextUrl.searchParams.get('callbackUrl');
    const redirectUrl = callbackUrl || '/';
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  }

  // Allow the request to proceed normally
  return NextResponse.next();
}

/**
 * Configure which routes this proxy should run on
 * 
 * Optimized to only run on routes that need auth checks
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes (handle auth separately in route handlers)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (public files)
     * - files with extensions (.svg, .png, .jpg, etc.)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|eot)$).*)',
  ],
};