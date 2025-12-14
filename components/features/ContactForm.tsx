'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'; // Import zod to infer type
import { contactFormSchema } from '@/lib/validations';
import { Button, Input, Textarea, Select } from '@/components/ui';

// Infer the type from the schema
type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
    const t = useTranslations('contact.form');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            preferredContact: 'email',
            serviceInterest: 'finance',
        },
    });

    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!response.ok) throw new Error('Failed to submit');

            setSubmitStatus('success');
            reset();
        } catch (error) {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {submitStatus === 'success' && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold">Succès! </strong>
                    <span className="block sm:inline">{t('success')}</span>
                </div>
            )}

            {submitStatus === 'error' && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold">Erreur! </strong>
                    <span className="block sm:inline">{t('error')}</span>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label={t('firstName')}
                    placeholder="Jean"
                    error={errors.firstName?.message}
                    required
                    {...register('firstName')}
                />
                <Input
                    label={t('lastName')}
                    placeholder="Dupont"
                    error={errors.lastName?.message}
                    required
                    {...register('lastName')}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label={t('email')}
                    type="email"
                    placeholder="jean.dupont@exemple.com"
                    error={errors.email?.message}
                    required
                    leftIcon={
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                        </svg>
                    }
                    {...register('email')}
                />
                <Input
                    label={t('phone')}
                    placeholder="+225 01 02 03 04 05"
                    error={errors.phone?.message}
                    leftIcon={
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                    }
                    {...register('phone')}
                />
            </div>

            <Input
                label={t('company')}
                placeholder="Votre entreprise"
                error={errors.company?.message}
                {...register('company')}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                    label={t('serviceInterest')}
                    options={[
                        { value: 'finance', label: 'Finance & Investissement' },
                        { value: 'industrie', label: 'Industrie & Béton' },
                        { value: 'commerce', label: 'Commerce & Approvisionnement' },
                    ]}
                    error={errors.serviceInterest?.message}
                    {...register('serviceInterest')}
                />
                <Select
                    label={t('preferredContact')}
                    options={[
                        { value: 'email', label: 'Email' },
                        { value: 'phone', label: 'Téléphone' },
                        { value: 'whatsapp', label: 'WhatsApp' },
                    ]}
                    error={errors.preferredContact?.message}
                    {...register('preferredContact')}
                />
            </div>

            <Input
                label={t('subject')}
                placeholder="Demande de renseignements"
                error={errors.subject?.message}
                required
                {...register('subject')}
            />

            <Textarea
                label={t('message')}
                placeholder="Détaillez votre demande ici..."
                error={errors.message?.message}
                required
                rows={5}
                {...register('message')}
            />

            <div className="flex items-start gap-2">
                <input
                    type="checkbox"
                    id="consent"
                    className="mt-1"
                    {...register('consentGiven')}
                />
                <label htmlFor="consent" className="text-sm text-gray-600">
                    {t('consent')}
                </label>
            </div>
            {errors.consentGiven && (
                <p className="text-red-500 text-sm mt-1">{errors.consentGiven.message}</p>
            )}

            <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isSubmitting}
            >
                {t('submit')}
            </Button>
        </form>
    );
}
