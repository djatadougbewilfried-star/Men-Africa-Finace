'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { financingSimulatorSchema } from '@/lib/validations';
import { Button, Input, Card, CardBody, Badge } from '@/components/ui';

type SimulatorData = z.infer<typeof financingSimulatorSchema>;

export default function FinancingSimulator() {
    const t = useTranslations('simulator');
    const [result, setResult] = useState<{ monthlyPayment: number; totalPayment: number; totalInterest: number } | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SimulatorData>({
        resolver: zodResolver(financingSimulatorSchema),
        defaultValues: {
            amount: 1000000,
            duration: 12,
            interestRate: 5,
        },
    });

    const calculateLoan = (data: SimulatorData) => {
        const { amount, duration, interestRate } = data;
        const monthlyRate = interestRate / 100 / 12;

        let monthlyPayment = 0;
        if (monthlyRate === 0) {
            monthlyPayment = amount / duration;
        } else {
            monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, duration)) / (Math.pow(1 + monthlyRate, duration) - 1);
        }

        const totalPayment = monthlyPayment * duration;
        const totalInterest = totalPayment - amount;

        setResult({
            monthlyPayment,
            totalPayment,
            totalInterest,
        });
    };

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('fr-CI', { style: 'currency', currency: 'XOF' }).format(value);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Form */}
            <Card variant="default">
                <CardBody className="p-8">
                    <h2 className="text-2xl font-bold mb-6 text-primary">{t('title')}</h2>
                    <form onSubmit={handleSubmit(calculateLoan)} className="space-y-6">
                        <Input
                            label={t('amount')}
                            type="number"
                            placeholder="1 000 000"
                            error={errors.amount?.message}
                            required
                            min={100000}
                            {...register('amount', { valueAsNumber: true })}
                        />

                        <div className="grid grid-cols-2 gap-6">
                            <Input
                                label={t('duration')}
                                type="number"
                                placeholder="12"
                                error={errors.duration?.message}
                                required
                                min={3}
                                max={120}
                                {...register('duration', { valueAsNumber: true })}
                            />
                            <Input
                                label={t('rate')}
                                type="number"
                                placeholder="5"
                                step="0.1"
                                error={errors.interestRate?.message}
                                required
                                min={0}
                                max={50}
                                {...register('interestRate', { valueAsNumber: true })}
                            />
                        </div>

                        <Button type="submit" variant="primary" size="lg" fullWidth>
                            {t('calculate')}
                        </Button>
                    </form>
                </CardBody>
            </Card>

            {/* Results */}
            <Card variant="elevated" className={`bg-primary text-white transition-opacity duration-500 ${result ? 'opacity-100' : 'opacity-90'}`}>
                <CardBody className="p-8 h-full flex flex-col justify-center">
                    {!result ? (
                        <div className="text-center opacity-70 py-12">
                            <div className="text-6xl mb-4">🧮</div>
                            <p className="text-xl">{t('subtitle')}</p>
                        </div>
                    ) : (
                        <div className="space-y-8 animate-fade-in-up">
                            <div className="text-center border-b border-white/20 pb-8">
                                <p className="text-sm uppercase tracking-wider opacity-80 mb-2">{t('results.monthlyPayment')}</p>
                                <div className="text-5xl font-bold text-accent">
                                    {formatCurrency(result.monthlyPayment)}
                                </div>
                                <p className="text-sm mt-2 opacity-80">/ mois</p>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <p className="text-sm uppercase tracking-wider opacity-80 mb-1">{t('results.totalPayment')}</p>
                                    <p className="text-xl font-bold">{formatCurrency(result.totalPayment)}</p>
                                </div>
                                <div>
                                    <p className="text-sm uppercase tracking-wider opacity-80 mb-1">{t('results.totalInterest')}</p>
                                    <p className="text-xl font-bold text-red-300">{formatCurrency(result.totalInterest)}</p>
                                </div>
                            </div>

                            <div className="pt-6">
                                <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-primary">
                                    {t('requestFinancing')}
                                </Button>
                            </div>
                        </div>
                    )}
                </CardBody>
            </Card>
        </div>
    );
}
