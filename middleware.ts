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

    // Handle API routes (no i18n needed)
    if (pathname.startsWith('/api')) {
        return NextResponse.next();
    }

    // Apply i18n middleware
    return intlMiddleware(request);
}

export const config = {
    matcher: [
        // Match all pathnames except static files
        '/((?!_next|api|favicon.ico|.*\\..*).*)',
        '/api/:path*',
    ],
};
