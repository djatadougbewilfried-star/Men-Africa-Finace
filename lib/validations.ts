/**
 * Men Africa Company - Validation Schemas
 * Zod schemas for form validation and API input sanitization
 */

import { z } from 'zod';

// ================================
// Common Patterns
// ================================

// Côte d'Ivoire phone number regex
const phoneRegexCI = /^(\+225)?[0-9]{10}$/;

// Email regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ================================
// User Schemas
// ================================

export const loginSchema = z.object({
    email: z
        .string()
        .min(1, 'L\'email est requis')
        .email('Email invalide')
        .transform((v) => v.toLowerCase().trim()),
    password: z
        .string()
        .min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
    remember: z.boolean().optional().default(false),
});

export const registerSchema = z
    .object({
        firstName: z
            .string()
            .min(2, 'Le prénom doit contenir au moins 2 caractères')
            .max(50, 'Le prénom ne peut pas dépasser 50 caractères')
            .transform((v) => v.trim()),
        lastName: z
            .string()
            .min(2, 'Le nom doit contenir au moins 2 caractères')
            .max(50, 'Le nom ne peut pas dépasser 50 caractères')
            .transform((v) => v.trim()),
        email: z
            .string()
            .min(1, 'L\'email est requis')
            .email('Email invalide')
            .transform((v) => v.toLowerCase().trim()),
        phone: z
            .string()
            .regex(phoneRegexCI, 'Numéro de téléphone invalide (format: +225XXXXXXXXXX)')
            .transform((v) => v.replace(/\s/g, '')),
        password: z
            .string()
            .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
            .regex(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                'Le mot de passe doit contenir une majuscule, une minuscule et un chiffre'
            ),
        confirmPassword: z.string(),
        company: z.string().max(100).optional(),
        acceptTerms: z.boolean().refine((val) => val === true, {
            message: 'Vous devez accepter les conditions d\'utilisation',
        }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Les mots de passe ne correspondent pas',
        path: ['confirmPassword'],
    });

export const forgotPasswordSchema = z.object({
    email: z
        .string()
        .min(1, 'L\'email est requis')
        .email('Email invalide')
        .transform((v) => v.toLowerCase().trim()),
});

export const resetPasswordSchema = z
    .object({
        password: z
            .string()
            .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
            .regex(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                'Le mot de passe doit contenir une majuscule, une minuscule et un chiffre'
            ),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Les mots de passe ne correspondent pas',
        path: ['confirmPassword'],
    });

export const updateProfileSchema = z.object({
    firstName: z.string().min(2).max(50).optional(),
    lastName: z.string().min(2).max(50).optional(),
    phone: z.string().regex(phoneRegexCI).optional(),
    company: z.string().max(100).optional(),
    avatar: z.string().url().optional(),
});

// ================================
// Contact Form Schemas
// ================================

export const contactFormSchema = z.object({
    firstName: z
        .string()
        .min(2, 'Le prénom doit contenir au moins 2 caractères')
        .max(50)
        .transform((v) => v.trim()),
    lastName: z
        .string()
        .min(2, 'Le nom doit contenir au moins 2 caractères')
        .max(50)
        .transform((v) => v.trim()),
    email: z
        .string()
        .min(1, 'L\'email est requis')
        .email('Email invalide')
        .transform((v) => v.toLowerCase().trim()),
    phone: z
        .string()
        .regex(phoneRegexCI, 'Numéro de téléphone invalide')
        .optional()
        .or(z.literal('')),
    company: z.string().max(100).optional(),
    subject: z
        .string()
        .min(5, 'Le sujet doit contenir au moins 5 caractères')
        .max(200),
    message: z
        .string()
        .min(20, 'Le message doit contenir au moins 20 caractères')
        .max(2000, 'Le message ne peut pas dépasser 2000 caractères'),
    serviceInterest: z.enum(['finance', 'industrie', 'commerce']).optional(),
    preferredContact: z.enum(['email', 'phone', 'whatsapp']),
    consentGiven: z.boolean().refine((val) => val === true, {
        message: 'Vous devez accepter le traitement de vos données',
    }),
});

// ================================
// Devis (Quote) Schemas
// ================================

export const devisSchema = z.object({
    firstName: z.string().min(2).max(50),
    lastName: z.string().min(2).max(50),
    email: z.string().email(),
    phone: z.string().regex(phoneRegexCI),
    company: z.string().max(100).optional(),
    serviceCategory: z.enum(['finance', 'industrie', 'commerce']),
    serviceType: z.string().min(2).max(100),
    description: z.string().min(20).max(5000),
    budget: z.string().max(100).optional(),
    deadline: z.string().optional(), // ISO date string
});

// ================================
// Financing Simulator Schemas
// ================================

export const financingSimulatorSchema = z.object({
    amount: z
        .number()
        .min(100000, 'Le montant minimum est de 100 000 FCFA')
        .max(1000000000, 'Le montant maximum est de 1 milliard FCFA'),
    duration: z
        .number()
        .min(3, 'La durée minimum est de 3 mois')
        .max(120, 'La durée maximum est de 120 mois'),
    interestRate: z
        .number()
        .min(0, 'Le taux ne peut pas être négatif')
        .max(50, 'Le taux maximum est de 50%'),
});

// ================================
// Concrete Configurator Schemas
// ================================

export const concreteQuoteItemSchema = z.object({
    productId: z.string().uuid(),
    quantity: z.number().min(1).max(10000),
});

export const concreteQuoteSchema = z.object({
    items: z.array(concreteQuoteItemSchema).min(1, 'Le panier ne peut pas être vide'),
    deliveryAddress: z.string().min(10).max(500).optional(),
    notes: z.string().max(1000).optional(),
});

// ================================
// Newsletter Schema
// ================================

export const newsletterSchema = z.object({
    email: z
        .string()
        .min(1, 'L\'email est requis')
        .email('Email invalide')
        .transform((v) => v.toLowerCase().trim()),
    firstName: z.string().max(50).optional(),
    lastName: z.string().max(50).optional(),
});

// ================================
// Blog Comment Schema
// ================================

export const blogCommentSchema = z.object({
    content: z
        .string()
        .min(5, 'Le commentaire doit contenir au moins 5 caractères')
        .max(1000, 'Le commentaire ne peut pas dépasser 1000 caractères'),
    postId: z.string().uuid(),
});

// ================================
// Search Schema
// ================================

export const searchSchema = z.object({
    query: z
        .string()
        .min(2, 'La recherche doit contenir au moins 2 caractères')
        .max(100)
        .transform((v) => v.trim()),
    category: z.enum(['all', 'services', 'blog', 'projects']).optional().default('all'),
    page: z.number().min(1).optional().default(1),
    limit: z.number().min(1).max(50).optional().default(10),
});

// ================================
// RGPD Data Export Schema
// ================================

export const dataExportSchema = z.object({
    email: z.string().email(),
    reason: z.string().max(500).optional(),
});

// ================================
// Type Exports
// ================================

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ContactFormInput = z.infer<typeof contactFormSchema>;
export type DevisInput = z.infer<typeof devisSchema>;
export type FinancingSimulatorInput = z.infer<typeof financingSimulatorSchema>;
export type ConcreteQuoteInput = z.infer<typeof concreteQuoteSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type SearchInput = z.infer<typeof searchSchema>;
