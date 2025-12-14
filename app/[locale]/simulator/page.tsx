import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import FinancingSimulator from '@/components/features/FinancingSimulator';

export const metadata = {
    title: 'Simulateur de Financement - Men Africa Company',
};

export default async function SimulatorPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <SimulatorPageContent />;
}

function SimulatorPageContent() {
    const t = useTranslations('simulator');

    return (
        <div className="pb-20">
            <section className="bg-primary text-white py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold mb-4 animate-fade-in-up">{t('title')}</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto animate-fade-in-up delay-100">
                        {t('subtitle')}
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12 -mt-10">
                <FinancingSimulator />
            </div>
        </div>
    );
}
