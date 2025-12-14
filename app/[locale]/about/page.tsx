import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Card, CardBody } from '@/components/ui';

import { getTranslations } from 'next-intl/server';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'about' });

    return {
        title: t('title'),
        description: t('mission.content'),
    };
}

export default async function AboutPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <AboutContent />;
}

function AboutContent() {
    const t = useTranslations('about');

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="bg-primary text-white py-24 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-5xl font-bold mb-6 animate-fade-in-up">{t('title')}</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto animate-fade-in-up delay-100">
                        {t('mission.title')}
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="container mx-auto px-4 py-16 -mt-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card variant="elevated" className="h-full">
                        <CardBody className="p-8 flex flex-col items-center text-center h-full">
                            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6 text-accent">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold mb-4 text-primary">{t('mission.title')}</h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                {t('mission.content')}
                            </p>
                        </CardBody>
                    </Card>

                    <Card variant="elevated" className="h-full">
                        <CardBody className="p-8 flex flex-col items-center text-center h-full">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="2" y1="12" x2="22" y2="12" />
                                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold mb-4 text-primary">{t('vision.title')}</h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                {t('vision.content')}
                            </p>
                        </CardBody>
                    </Card>
                </div>
            </section>

            {/* Values */}
            <section className="bg-light py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary mb-4">{t('values.title')}</h2>
                        <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <ValueCard
                            title={t('values.excellence')}
                            icon={<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />}
                            color="accent"
                            delay={100}
                        />
                        <ValueCard
                            title={t('values.integrity')}
                            icon={<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />}
                            color="primary"
                            delay={200}
                        />
                        <ValueCard
                            title={t('values.innovation')}
                            icon={<path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />}
                            color="accent"
                            delay={300}
                        />
                        <ValueCard
                            title={t('values.partnership')}
                            icon={<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />}
                            color="primary"
                            delay={400}
                        />
                    </div>
                </div>
            </section>

            {/* Team Section (Placeholder) */}
            <section className="container mx-auto px-4 py-20">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-4">{t('team.title')}</h2>
                    <p className="text-muted max-w-2xl mx-auto">{t('team.subtitle')}</p>
                </div>

                <div className="text-center p-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                    <p className="text-gray-500 italic">Photos et bios de l'équipe à venir...</p>
                </div>
            </section>
        </div>
    );
}

function ValueCard({ title, icon, color, delay }: { title: string; icon: React.ReactNode; color: 'primary' | 'accent'; delay: number }) {
    const textColor = color === 'primary' ? 'text-primary' : 'text-accent';
    const bgColor = color === 'primary' ? 'bg-primary/10' : 'bg-accent/10';

    return (
        <Card variant="default" className={`text-center h-full hover:shadow-lg transition-all duration-300 animate-fade-in-up delay-${delay}`}>
            <CardBody className="p-8">
                <div className={`w-14 h-14 ${bgColor} ${textColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {icon}
                    </svg>
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
            </CardBody>
        </Card>
    );
}
