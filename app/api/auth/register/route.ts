/**
 * Men Africa Company - Register API Route
 * Handles new user registration
 */

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { registerSchema } from '@/lib/validations';
import { z } from 'zod';

export async function POST(request: NextRequest) {
    try {
        // Parse and validate request body
        const body = await request.json();
        const validatedData = registerSchema.parse(body);

        // Create Supabase client
        const supabase = await createClient();

        // Register new user
        const { data, error } = await supabase.auth.signUp({
            email: validatedData.email,
            password: validatedData.password,
            options: {
                data: {
                    first_name: validatedData.firstName,
                    last_name: validatedData.lastName,
                    phone: validatedData.phone,
                    company: validatedData.company || null,
                    role: 'client', // Default role
                },
                emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
            },
        });

        if (error) {
            // Handle specific error cases
            if (error.message.includes('already registered')) {
                return NextResponse.json(
                    {
                        success: false,
                        error: {
                            code: 'EMAIL_EXISTS',
                            message: 'Un compte avec cet email existe déjà',
                        },
                    },
                    { status: 409 }
                );
            }

            console.error('Registration error:', error);
            return NextResponse.json(
                {
                    success: false,
                    error: {
                        code: 'REGISTRATION_FAILED',
                        message: 'L\'inscription a échoué. Veuillez réessayer.',
                    },
                },
                { status: 400 }
            );
        }

        // Success response
        return NextResponse.json({
            success: true,
            data: {
                user: {
                    id: data.user?.id,
                    email: data.user?.email,
                },
                message: 'Un email de confirmation a été envoyé à votre adresse.',
                requiresEmailVerification: !data.session, // If no session, email verification is required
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
        console.error('Registration error:', error);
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
