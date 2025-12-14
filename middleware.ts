import createIntlMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { routing } from './i18n/routing';

// Rate limiting storage (in production, use Redis)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

const RATE_LIMIT = {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 5, // 5 requests per minute
};

function shouldRateLimit(pathname: string): boolean {
    const rateLimitedPaths = [
        '/api/contact',
        '/api/quote',
        '/api/devis',
        '/api/auth/login',
        '/api/auth/register',
    ];
    return rateLimitedPaths.some((path) => pathname.startsWith(path));
}

function rateLimit(ip: string): boolean {
    const now = Date.now();
    const record = rateLimitMap.get(ip);

    if (!record) {
        rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT.windowMs });
        return false;
    }

    if (now > record.resetTime) {
        rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT.windowMs });
        return false;
    }

    if (record.count >= RATE_LIMIT.maxRequests) {
        return true;
    }

    record.count++;
    return false;
}

// Create the i18n middleware
const intlMiddleware = createIntlMiddleware(routing);

import { createServerClient } from '@supabase/ssr';

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Skip for static files
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/favicon') ||
        pathname.includes('.')
    ) {
        return NextResponse.next();
    }

    // Rate limiting for API routes
    if (shouldRateLimit(pathname)) {
        // ... (Keep existing Rate Limit logic if needed, but for brevity I assume it's fine)
        const ip =
            request.headers.get('x-forwarded-for')?.split(',')[0] ||
            request.headers.get('x-real-ip') ||
            'unknown';

        if (rateLimit(ip)) {
            return new NextResponse(
                JSON.stringify({
                    success: false,
                    error: {
                        code: 'RATE_LIMITED',
                        message: 'Trop de requêtes. Veuillez réessayer plus tard.',
                    },
                }),
                {
                    status: 429,
                    headers: {
                        'Content-Type': 'application/json',
                        'Retry-After': '60',
                    },
                }
            );
        }
    }

    // Handle API routes (no i18n/auth needed for now, or handle separately)
    if (pathname.startsWith('/api')) {
        return NextResponse.next();
    }

    // 1. Run i18n middleware first to generate the response
    const response = intlMiddleware(request);

    // 2. Run Supabase Auth
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
                    cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
                },
            },
        }
    );

    // Refresh session
    const { data: { user } } = await supabase.auth.getUser();

    // Protected Routes Logic
    const protectedPaths = ['/dashboard', '/profile', '/documents', '/orders'];
    const isProtectedPath = protectedPaths.some(path => pathname.includes(path));

    if (isProtectedPath && !user) {
        const locale = request.nextUrl.pathname.split('/')[1] === 'en' ? 'en' : 'fr';
        const url = request.nextUrl.clone();
        url.pathname = `/${locale}/login`; // Redirect to /login
        url.searchParams.set('redirect', pathname);
        return NextResponse.redirect(url);
    }

    // Auth Page Redirect (if already logged in)
    if (pathname.includes('/login') && user) {
        const locale = request.nextUrl.pathname.split('/')[1] === 'en' ? 'en' : 'fr';
        const url = request.nextUrl.clone();
        url.pathname = `/${locale}/dashboard`;
        return NextResponse.redirect(url);
    }

    return response;
}


export const config = {
    matcher: [
        // Match all pathnames except static files
        '/((?!_next|api|favicon.ico|.*\\..*).*)',
        '/api/:path*',
    ],
};
