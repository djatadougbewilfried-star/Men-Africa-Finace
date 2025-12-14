/**
 * Men Africa Company - Devis (Quote) API Route
 * Handles quote request submissions
 */

import { NextRequest, NextResponse } from 'next/server';
import { devisSchema } from '@/lib/validations';
import { prisma } from '@/lib/db';
import { generateReference } from '@/lib/utils';
import { z } from 'zod';

export async function POST(request: NextRequest) {
    try {
        // Parse and validate request body
        const body = await request.json();
        const validatedData = devisSchema.parse(body);

        // Generate unique reference
        const reference = generateReference('DEV');

        // Sanitize input
        const sanitizedDescription = validatedData.description
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        // Save to database
        const devis = await prisma.devis.create({
            data: {
                reference,
                firstName: validatedData.firstName,
                lastName: validatedData.lastName,
                email: validatedData.email,
                phone: validatedData.phone,
                company: validatedData.company || null,
                serviceCategory: validatedData.serviceCategory.toUpperCase() as 'FINANCE' | 'INDUSTRIE' | 'COMMERCE',
                serviceType: validatedData.serviceType,
                description: sanitizedDescription,
                budget: validatedData.budget || null,
                deadline: validatedData.deadline ? new Date(validatedData.deadline) : null,
                status: 'PENDING',
            },
        });

        // TODO: Send email notification to admin
        // TODO: Send confirmation email to user with reference number

        console.log(`Devis created: ${devis.reference}`);

        return NextResponse.json({
            success: true,
            data: {
                id: devis.id,
                reference: devis.reference,
                message: `Votre demande de devis a été enregistrée avec succès. Référence: ${devis.reference}. Nous vous contacterons sous 48h.`,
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
        console.error('Devis creation error:', error);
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

// GET endpoint to retrieve devis by reference (for authenticated users)
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = request.nextUrl;
        const reference = searchParams.get('reference');
        const email = searchParams.get('email');

        if (!reference || !email) {
            return NextResponse.json(
                {
                    success: false,
                    error: {
                        code: 'MISSING_PARAMS',
                        message: 'Référence et email requis',
                    },
                },
                { status: 400 }
            );
        }

        const devis = await prisma.devis.findFirst({
            where: {
                reference,
                email: email.toLowerCase(),
            },
            select: {
                id: true,
                reference: true,
                serviceCategory: true,
                serviceType: true,
                status: true,
                quotedAmount: true,
                createdAt: true,
                respondedAt: true,
            },
        });

        if (!devis) {
            return NextResponse.json(
                {
                    success: false,
                    error: {
                        code: 'NOT_FOUND',
                        message: 'Devis non trouvé',
                    },
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: devis,
        });
    } catch (error) {
        console.error('Devis retrieval error:', error);
        return NextResponse.json(
            {
                success: false,
                error: {
                    code: 'INTERNAL_ERROR',
                    message: 'Une erreur est survenue.',
                },
            },
            { status: 500 }
        );
    }
}
