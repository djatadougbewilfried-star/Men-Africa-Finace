/**
 * Men Africa Company - Supabase Middleware
 * Handles session refresh and auth state
 */

import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) =>
                        request.cookies.set(name, value)
                    );
                    supabaseResponse = NextResponse.next({
                        request,
                    });
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    );
                },
            },
        }
    );

    // IMPORTANT: Avoid writing any logic between createServerClient and
    // supabase.auth.getUser(). A simple mistake could make your application
    // very slow or even cause security issues.
    const {
        data: { user },
    } = await supabase.auth.getUser();

    // Protected routes - redirect to login if not authenticated
    const protectedPaths = ['/dashboard', '/profile', '/settings'];
    const isProtectedPath = protectedPaths.some((path) =>
        request.nextUrl.pathname.includes(path)
    );

    if (isProtectedPath && !user) {
        // Extract locale from the path
        const pathParts = request.nextUrl.pathname.split('/');
        const locale = pathParts[1] === 'en' ? 'en' : 'fr';

        const url = request.nextUrl.clone();
        url.pathname = `/${locale}/auth/login`;
        url.searchParams.set('redirect', request.nextUrl.pathname);
        return NextResponse.redirect(url);
    }

    // Redirect authenticated users away from auth pages
    const authPaths = ['/auth/login', '/auth/register'];
    const isAuthPath = authPaths.some((path) =>
        request.nextUrl.pathname.includes(path)
    );

    if (isAuthPath && user) {
        const pathParts = request.nextUrl.pathname.split('/');
        const locale = pathParts[1] === 'en' ? 'en' : 'fr';

        const url = request.nextUrl.clone();
        url.pathname = `/${locale}/dashboard`;
        return NextResponse.redirect(url);
    }

    return supabaseResponse;
}
