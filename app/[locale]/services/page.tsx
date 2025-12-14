import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Button, Card, CardBody } from '@/components/ui';

import { getTranslations } from 'next-intl/server';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'services' });

    return {
        title: t('title'),
        description: t('subtitle'),
    };
}

export default async function ServicesPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <ServicesContent />;
}

function ServicesContent() {
    const t = useTranslations('services');

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="bg-primary text-white py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold mb-4 animate-fade-in-up">{t('title')}</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto animate-fade-in-up delay-100">
                        {t('subtitle')}
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="container mx-auto px-4 -mt-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Finance */}
                    <ServiceCard
                        id="finance"
                        icon={
                            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        }
                    />

                    {/* Industrie */}
                    <ServiceCard
                        id="industrie"
                        icon={
                            <path d="M2 20h20M5 20V8l5 4V8l5 4V8l5 4v12" />
                        }
                    />

                    {/* Commerce */}
                    <ServiceCard
                        id="commerce"
                        icon={
                            <>
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                <polyline points="9,22 9,12 15,12 15,22" />
                            </>
                        }
                    />
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto px-4 mt-20 text-center">
                <div className="bg-light p-12 rounded-2xl">
                    <h2 className="text-3xl font-bold mb-4">{t('cta.title')}</h2>
                    <Link href="/contact">
                        <Button variant="primary" size="lg">
                            {t('cta.button')}
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}

function ServiceCard({ id, icon }: { id: string; icon: React.ReactNode }) {
    const t = useTranslations(`services.${id}`);

    return (
        <Card variant="elevated" className="h-full hover:transform hover:-translate-y-2 transition-transform duration-300">
            <CardBody className="flex flex-col h-full text-center p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {icon}
                    </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-primary">{t('title')}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{t('subtitle')}</p>
                <Link href={`/services/${id}`} className="mt-auto">
                    <Button variant="outline" fullWidth>
                        En savoir plus
                    </Button>
                </Link>
            </CardBody>
        </Card>
    );
}
