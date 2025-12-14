import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Card, CardBody } from '@/components/ui';
import ContactForm from '@/components/features/ContactForm';

export const metadata = {
    title: 'Contact - Men Africa Company',
};

export default async function ContactPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <ContactContent />;
}

function ContactContent() {
    const t = useTranslations('contact');

    return (
        <div className="pb-20">
            {/* Hero */}
            <section className="bg-primary text-white py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold mb-4 animate-fade-in-up">{t('title')}</h1>
                    <p className="text-xl opacity-90 animate-fade-in-up delay-100">{t('subtitle')}</p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12 -mt-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Info Cards */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card variant="elevated">
                            <CardBody className="p-6">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <span className="text-accent">📍</span> {t('info.address')}
                                </h3>
                                <p className="text-gray-600">
                                    Abidjan, Cocody<br />
                                    Côte d&apos;Ivoire
                                </p>
                            </CardBody>
                        </Card>

                        <Card variant="elevated">
                            <CardBody className="p-6">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <span className="text-accent">📞</span> {t('info.phone')}
                                </h3>
                                <p className="text-gray-600 space-y-2">
                                    <span className="block">+225 27 00 00 00</span>
                                    <span className="block text-sm text-gray-500">{t('info.hours')}</span>
                                </p>
                            </CardBody>
                        </Card>

                        <Card variant="elevated">
                            <CardBody className="p-6">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <span className="text-accent">✉️</span> {t('info.email')}
                                </h3>
                                <p className="text-gray-600">
                                    contact@menafrica.com
                                </p>
                            </CardBody>
                        </Card>

                        {/* Map Placeholder */}
                        <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center text-gray-500">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127160.79379685374!2d-4.081395802264506!3d5.346850259882208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1ea5311959121%3A0x3fe70ddce19221a6!2sAbidjan%2C%20C%C3%B4te%20d&#39;Ivoire!5e0!3m2!1sen!2sfr!4v1704987654321!5m2!1sen!2sfr"
                                width="100%"
                                height="100%"
                                style={{ border: 0, borderRadius: '0.75rem' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <Card variant="default">
                            <CardBody className="p-8">
                                <h2 className="text-2xl font-bold mb-6 text-primary">Envoyez-nous un message</h2>
                                <ContactForm />
                            </CardBody>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
