/**
 * Men Africa Company - Login API Route
 * Handles user authentication with email/password
 */

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { loginSchema } from '@/lib/validations';
import { z } from 'zod';

export async function POST(request: NextRequest) {
    try {
        // Parse and validate request body
        const body = await request.json();
        const validatedData = loginSchema.parse(body);

        // Create Supabase client
        const supabase = await createClient();

        // Attempt to sign in
        const { data, error } = await supabase.auth.signInWithPassword({
            email: validatedData.email,
            password: validatedData.password,
        });

        if (error) {
            // Log failed attempt for security monitoring
            console.warn(`Failed login attempt for email: ${validatedData.email}`);

            return NextResponse.json(
                {
                    success: false,
                    error: {
                        code: 'INVALID_CREDENTIALS',
                        message: 'Email ou mot de passe incorrect',
                    },
                },
                { status: 401 }
            );
        }

        // Success response
        return NextResponse.json({
            success: true,
            data: {
                user: {
                    id: data.user.id,
                    email: data.user.email,
                    firstName: data.user.user_metadata?.first_name,
                    lastName: data.user.user_metadata?.last_name,
                },
            },
        });
    } catch (error) {
        // Handle validation errors
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                {
                    success: false,
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: 'Données invalides',
                        details: error.flatten().fieldErrors,
                    },
                },
                { status: 400 }
            );
        }

        // Handle unexpected errors
        console.error('Login error:', error);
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
