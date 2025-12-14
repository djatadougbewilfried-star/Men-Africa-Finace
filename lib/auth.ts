/**
 * Men Africa Company - Authentication Helpers
 * Server-side authentication utilities
 */

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import type { User } from '@/types';

/**
 * Get the current authenticated user
 * Returns null if not authenticated
 */
export async function getCurrentUser(): Promise<User | null> {
    const supabase = await createClient();

    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        return null;
    }

    // Map Supabase user to our User type
    return {
        id: user.id,
        email: user.email || '',
        firstName: user.user_metadata?.first_name || '',
        lastName: user.user_metadata?.last_name || '',
        phone: user.user_metadata?.phone,
        company: user.user_metadata?.company,
        role: user.user_metadata?.role || 'client',
        avatar: user.user_metadata?.avatar_url,
        emailVerified: !!user.email_confirmed_at,
        twoFactorEnabled: user.user_metadata?.two_factor_enabled || false,
        createdAt: new Date(user.created_at),
        updatedAt: new Date(user.updated_at || user.created_at),
    };
}

/**
 * Require authentication - redirects to login if not authenticated
 */
export async function requireAuth(locale: string = 'fr'): Promise<User> {
    const user = await getCurrentUser();

    if (!user) {
        redirect(`/${locale}/auth/login`);
    }

    return user;
}

/**
 * Require admin role - redirects if not admin
 */
export async function requireAdmin(locale: string = 'fr'): Promise<User> {
    const user = await requireAuth(locale);

    if (user.role !== 'admin') {
        redirect(`/${locale}/dashboard`);
    }

    return user;
}

/**
 * Sign out the current user
 */
export async function signOut(locale: string = 'fr') {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect(`/${locale}`);
}

/**
 * Get the current session
 */
export async function getSession() {
    const supabase = await createClient();
    const { data: { session } } = await supabase.auth.getSession();
    return session;
}

/**
 * Check if user is authenticated (without redirecting)
 */
export async function isAuthenticated(): Promise<boolean> {
    const user = await getCurrentUser();
    return user !== null;
}

/**
 * Refresh the session token
 */
export async function refreshSession() {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.refreshSession();
    return { session: data.session, error };
}
