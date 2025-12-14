/**
 * Men Africa Company - Contact Form API Route
 * Handles contact form submissions with validation
 */

import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations';
import { prisma } from '@/lib/db';
import { z } from 'zod';

export async function POST(request: NextRequest) {
    try {
        // Parse and validate request body
        const body = await request.json();
        const validatedData = contactFormSchema.parse(body);

        // Sanitize input (basic XSS prevention)
        const sanitizedData = {
            ...validatedData,
            message: validatedData.message
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;'),
            subject: validatedData.subject
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;'),
        };

        // Save to database
        const submission = await prisma.contactSubmission.create({
            data: {
                firstName: sanitizedData.firstName,
                lastName: sanitizedData.lastName,
                email: sanitizedData.email,
                phone: sanitizedData.phone || null,
                company: sanitizedData.company || null,
                subject: sanitizedData.subject,
                message: sanitizedData.message,
                serviceInterest: sanitizedData.serviceInterest
                    ? (sanitizedData.serviceInterest.toUpperCase() as 'FINANCE' | 'INDUSTRIE' | 'COMMERCE')
                    : null,
                preferredContact: sanitizedData.preferredContact,
                consentGiven: Boolean(sanitizedData.consentGiven),
            },
        });

        // TODO: Send email notification to admin
        // TODO: Send confirmation email to user

        // Log successful submission
        console.log(`Contact form submitted: ${submission.id}`);

        return NextResponse.json({
            success: true,
            data: {
                id: submission.id,
                message: 'Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.',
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

        // Handle database errors
        console.error('Contact form error:', error);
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
