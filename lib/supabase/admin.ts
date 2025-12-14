/**
 * Men Africa Company - Supabase Admin Client
 * Server-only client with service role for admin operations
 */

import { createClient } from '@supabase/supabase-js';

// IMPORTANT: This client should ONLY be used server-side
// It has full access to the database and bypasses RLS
export function createAdminClient() {
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
        throw new Error('SUPABASE_SERVICE_ROLE_KEY is not defined');
    }

    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY,
        {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
            },
        }
    );
}
