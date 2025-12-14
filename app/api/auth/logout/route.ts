/**
 * Men Africa Company - Logout API Route
 * Handles user sign out
 */

import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST() {
    try {
        const supabase = await createClient();

        // Sign out the user
        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error('Logout error:', error);
            return NextResponse.json(
                {
                    success: false,
                    error: {
                        code: 'LOGOUT_FAILED',
                        message: 'La déconnexion a échoué. Veuillez réessayer.',
                    },
                },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: 'Déconnexion réussie',
        });
    } catch (error) {
        console.error('Logout error:', error);
        return NextResponse.json(
            {
                success: false,
                error: {
                    code: 'INTERNAL_ERROR',
                    message: 'Une erreur est survenue. Veuillez réessayer.',
                },
            },
            { status: 500 }
        );
    }
}
