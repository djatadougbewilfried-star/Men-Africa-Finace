import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Header, Footer } from '@/components/layout';
import { CookieBanner } from '@/components/ui';

// Generate static params for all locales
export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

// Generate metadata for each locale
export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    const titles = {
        fr: 'Men Africa Company | Finance, Industrie & Commerce',
        en: 'Men Africa Company | Finance, Industry & Trade',
    };

    const descriptions = {
        fr: 'Votre partenaire de confiance en Finance, Industrie et Commerce en Côte d\'Ivoire.',
        en: 'Your trusted partner in Finance, Industry and Trade in Côte d\'Ivoire.',
    };

    return {
        metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://men-africa-company.com'),
        title: {
            default: titles[locale as keyof typeof titles] || titles.fr,
            template: '%s | Men Africa Company',
        },
        description: descriptions[locale as keyof typeof descriptions] || descriptions.fr,
        openGraph: {
            title: titles[locale as keyof typeof titles] || titles.fr,
            description: descriptions[locale as keyof typeof descriptions] || descriptions.fr,
            url: `/${locale}`,
            siteName: 'Men Africa Company',
            locale: locale,
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: titles[locale as keyof typeof titles] || titles.fr,
            description: descriptions[locale as keyof typeof descriptions] || descriptions.fr,
        },
        alternates: {
            canonical: `/${locale}`,
            languages: {
                fr: '/fr',
                en: '/en',
            },
        },
        icons: {
            icon: '/favicon.ico',
        },
    };
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    // Validate locale
    if (!routing.locales.includes(locale as 'fr' | 'en')) {
        notFound();
    }

    // Enable static rendering
    setRequestLocale(locale);

    // Load messages for the locale
    const messages = await getMessages();

    return (
        <html lang={locale}>
            <body className="flex min-h-screen flex-col">
                <NextIntlClientProvider messages={messages}>
                    <Header />
                    <main className="flex-1">{children}</main>
                    <Footer />
                    <CookieBanner />

                    {/* WhatsApp Floating Button */}
                    {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER && (
                        <a
                            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER.replace(/\+/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="whatsapp-button"
                            aria-label="Contact us on WhatsApp"
                            style={{
                                position: 'fixed',
                                bottom: '24px',
                                right: '24px',
                                width: '60px',
                                height: '60px',
                                backgroundColor: '#25D366',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                                zIndex: 1000,
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            }}
                        >
                            <svg
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="white"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                        </a>
                    )}
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
