import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { Button, Card, CardBody } from '@/components/ui';
import { servicesData, type ServiceCategory } from '@/lib/services-data';

export async function generateStaticParams() {
    return [
        { category: 'finance' },
        { category: 'industrie' },
        { category: 'commerce' },
    ];
}

export default async function ServiceDetailPage({
    params,
}: {
    params: Promise<{ locale: string; category: string }>;
}) {
    const { locale, category } = await params;

    if (!Object.keys(servicesData).includes(category)) {
        notFound();
    }

    setRequestLocale(locale);

    return <ServiceDetailContent category={category as ServiceCategory} />;
}

function ServiceDetailContent({ category }: { category: ServiceCategory }) {
    const t = useTranslations(`services.${category}`);
    const data = servicesData[category];

    return (
        <div className="pb-20">
            {/* Hero */}
            <section className="bg-primary text-white py-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl">
                        <Link href="/services" className="inline-flex items-center text-accent mb-6 hover:text-white transition-colors">
                            ← Retour aux services
                        </Link>
                        <h1 className="text-5xl font-bold mb-6 animate-fade-in-up">{t('title')}</h1>
                        <p className="text-xl opacity-90 animate-fade-in-up delay-100">{t('subtitle')}</p>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-bold mb-8 text-primary">Nos Solutions</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.features.map((feature, index) => (
                                <Card key={feature} variant="bordered" className={`animate-fade-in-up delay-${(index + 2) * 100}`}>
                                    <CardBody className="p-6">
                                        <h3 className="text-xl font-bold mb-3 text-secondary">
                                            {t(`services.${feature}`)}
                                        </h3>
                                        <p className="text-gray-600 text-sm">
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
                                        </p>
                                    </CardBody>
                                </Card>
                            ))}
                        </div>

                        {/* Additional Info Section */}
                        <div className="mt-12 bg-light p-8 rounded-xl border-l-4 border-accent">
                            <h3 className="text-xl font-bold mb-4">Pourquoi choisir notre expertise ?</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <span className="text-accent text-xl">✓</span>
                                    <span>Une approche personnalisée pour chaque projet</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-accent text-xl">✓</span>
                                    <span>Une équipe d'experts dédiés et expérimentés</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-accent text-xl">✓</span>
                                    <span>Un respect strict des normes et des délais</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1 space-y-8">
                        {/* Contact Card */}
                        <Card variant="elevated" className="bg-primary text-white sticky top-24">
                            <CardBody className="p-8">
                                <h3 className="text-2xl font-bold mb-4">Démarrer un projet</h3>
                                <p className="mb-6 opacity-90">
                                    Vous avez un projet en {category} ? Parlons-en dès aujourd'hui.
                                </p>
                                <div className="space-y-4">
                                    <Link href="/contact" className="block">
                                        <Button variant="primary" fullWidth>
                                            Contacter un expert
                                        </Button>
                                    </Link>
                                    <Link href="/devis" className="block">
                                        <Button variant="outline" fullWidth className="text-white border-white hover:bg-white hover:text-primary">
                                            Demander un devis
                                        </Button>
                                    </Link>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Other Services */}
                        <div className="bg-white p-6 rounded-xl border border-gray-100">
                            <h4 className="font-bold mb-4 text-gray-900">Autres Départements</h4>
                            <nav className="flex flex-col space-y-2">
                                {Object.keys(servicesData)
                                    .filter((k) => k !== category)
                                    .map((k) => (
                                        <Link
                                            key={k}
                                            href={`/services/${k}`}
                                            className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                                        >
                                            <span className="capitalize">{k}</span>
                                            <span className="text-gray-400 group-hover:text-accent">→</span>
                                        </Link>
                                    ))}
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
