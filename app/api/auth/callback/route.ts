/**
 * Men Africa Company - Auth Callback Route
 * Handles OAuth callbacks and email verification
 */

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
    const { searchParams, origin } = request.nextUrl;
    const code = searchParams.get('code');
    const next = searchParams.get('next') ?? '/fr/dashboard';
    const error = searchParams.get('error');
    const errorDescription = searchParams.get('error_description');

    // Handle error from OAuth provider
    if (error) {
        console.error('Auth callback error:', error, errorDescription);
        return NextResponse.redirect(
            `${origin}/fr/auth/login?error=${encodeURIComponent(errorDescription || error)}`
        );
    }

    if (code) {
        const supabase = await createClient();

        const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

        if (!exchangeError) {
            // Successful authentication
            return NextResponse.redirect(`${origin}${next}`);
        }

        console.error('Code exchange error:', exchangeError);
    }

    // Return to login with error
    return NextResponse.redirect(`${origin}/fr/auth/login?error=auth_callback_failed`);
}
