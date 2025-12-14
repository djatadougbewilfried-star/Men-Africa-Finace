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
                                {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER && (
                                    <a
                                        href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER.replace(/\+/g, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#25D366] hover:text-[#20BD5A] transition-colors bg-[#25D366]/10 px-3 py-2 rounded-lg w-full justify-center"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                        Discuter sur WhatsApp
                                    </a>
                                )}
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
