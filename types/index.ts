/**
 * Men Africa Company - TypeScript Types
 * Central type definitions for the application
 */

// ================================
// User Types
// ================================
export type UserRole = 'admin' | 'client' | 'editor';

export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    company?: string;
    role: UserRole;
    avatar?: string;
    emailVerified: boolean;
    twoFactorEnabled: boolean;
    createdAt: Date;
    updatedAt: Date;
}

// ================================
// Service Types
// ================================
export type ServiceCategory = 'finance' | 'industrie' | 'commerce';

export interface Service {
    id: string;
    slug: string;
    category: ServiceCategory;
    titleFr: string;
    titleEn: string;
    descriptionFr: string;
    descriptionEn: string;
    features: ServiceFeature[];
    image: string;
    isActive: boolean;
    order: number;
}

export interface ServiceFeature {
    id: string;
    titleFr: string;
    titleEn: string;
    descriptionFr: string;
    descriptionEn: string;
    icon: string;
}

// ================================
// Project/Realization Types
// ================================
export interface Project {
    id: string;
    slug: string;
    titleFr: string;
    titleEn: string;
    descriptionFr: string;
    descriptionEn: string;
    category: ServiceCategory;
    client: string;
    location: string;
    year: number;
    images: string[];
    featuredImage: string;
    isPublished: boolean;
    createdAt: Date;
}

// ================================
// Testimonial Types
// ================================
export interface Testimonial {
    id: string;
    clientName: string;
    clientPosition: string;
    clientCompany: string;
    clientAvatar?: string;
    contentFr: string;
    contentEn: string;
    rating: number;
    serviceCategory: ServiceCategory;
    isApproved: boolean;
    createdAt: Date;
}

// ================================
// Blog Types
// ================================
export type BlogCategory = 'finance' | 'industrie' | 'commerce' | 'actualites' | 'conseils';

export interface BlogPost {
    id: string;
    slug: string;
    titleFr: string;
    titleEn: string;
    excerptFr: string;
    excerptEn: string;
    contentFr: string;
    contentEn: string;
    featuredImage: string;
    category: BlogCategory;
    tags: string[];
    author: User;
    authorId: string;
    isPublished: boolean;
    publishedAt?: Date;
    viewCount: number;
    createdAt: Date;
    updatedAt: Date;
}

// ================================
// Devis (Quote Request) Types
// ================================
export type DevisStatus = 'pending' | 'reviewed' | 'sent' | 'accepted' | 'rejected' | 'expired';

export interface Devis {
    id: string;
    reference: string;
    userId?: string;
    user?: User;

    // Contact Info
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    company?: string;

    // Request Details
    serviceCategory: ServiceCategory;
    serviceType: string;
    description: string;
    budget?: string;
    deadline?: Date;

    // Status & Tracking
    status: DevisStatus;
    internalNotes?: string;
    quotedAmount?: number;
    quotedDocument?: string;

    // Metadata
    createdAt: Date;
    updatedAt: Date;
    respondedAt?: Date;
}

// ================================
// Commande (Order) Types
// ================================
export type CommandeStatus = 'pending' | 'confirmed' | 'processing' | 'delivered' | 'cancelled';

export interface Commande {
    id: string;
    reference: string;
    userId: string;
    user: User;
    devisId?: string;
    devis?: Devis;

    // Items
    items: CommandeItem[];

    // Pricing
    subtotal: number;
    tax: number;
    discount: number;
    total: number;
    currency: string;

    // Payment
    paymentMethod: 'stripe' | 'paytech' | 'bank_transfer';
    paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
    paymentReference?: string;

    // Delivery
    deliveryAddress?: string;
    deliveryNotes?: string;

    // Status
    status: CommandeStatus;

    // Metadata
    createdAt: Date;
    updatedAt: Date;
}

export interface CommandeItem {
    id: string;
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

// ================================
// Contact Form Types
// ================================
export interface ContactFormData {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    company?: string;
    subject: string;
    message: string;
    serviceInterest?: ServiceCategory;
    preferredContact: 'email' | 'phone' | 'whatsapp';
    consentGiven: boolean;
}

// ================================
// Financing Simulator Types
// ================================
export interface FinancingSimulation {
    amount: number;
    duration: number; // in months
    interestRate: number;
    monthlyPayment: number;
    totalPayment: number;
    totalInterest: number;
    schedule: PaymentScheduleItem[];
}

export interface PaymentScheduleItem {
    month: number;
    payment: number;
    principal: number;
    interest: number;
    remainingBalance: number;
}

// ================================
// Concrete Configurator Types
// ================================
export interface ConcreteProduct {
    id: string;
    name: string;
    category: string;
    description: string;
    unitPrice: number;
    unit: string;
    minQuantity: number;
    image: string;
}

export interface ConcreteQuoteItem {
    product: ConcreteProduct;
    quantity: number;
    subtotal: number;
}

export interface ConcreteQuote {
    items: ConcreteQuoteItem[];
    subtotal: number;
    deliveryFee: number;
    total: number;
    deliveryAddress?: string;
    notes?: string;
}

// ================================
// Navigation Types
// ================================
export interface NavItem {
    labelFr: string;
    labelEn: string;
    href: string;
    children?: NavItem[];
    icon?: string;
}

// ================================
// API Response Types
// ================================
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: {
        code: string;
        message: string;
        details?: Record<string, string[]>;
    };
    meta?: {
        page?: number;
        limit?: number;
        total?: number;
        totalPages?: number;
    };
}

// ================================
// Locale Types
// ================================
export type Locale = 'fr' | 'en';

export interface LocalizedString {
    fr: string;
    en: string;
}
