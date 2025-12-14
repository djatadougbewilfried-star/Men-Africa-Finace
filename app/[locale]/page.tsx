import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Button, Card, CardBody, AnimatedCounter, TestimonialCarousel } from '@/components/ui';
import styles from './page.module.css';

export default async function HomePage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <HomeContent />;
}

function HomeContent() {
    const t = useTranslations();

    return (
        <>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent}>
                        <h1 className={`${styles.heroTitle} animate-fade-in-up`}>
                            {t('home.hero.title')}
                        </h1>
                        <p className={`${styles.heroSubtitle} animate-fade-in-up delay-100`}>
                            {t('home.hero.subtitle')}
                        </p>
                        <div className={`${styles.heroButtons} animate-fade-in-up delay-200`}>
                            <Link href="/services">
                                <Button variant="primary" size="lg">
                                    {t('home.hero.cta')}
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary">
                                    {t('home.hero.ctaSecondary')}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3 Poles Section */}
            <section className="section bg-light py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-primary">{t('home.poles.title')}</h2>
                        <p className="text-muted max-w-2xl mx-auto">{t('home.poles.subtitle')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Finance Pole */}
                        <Card variant="elevated" className={styles.poleCard}>
                            <CardBody className="text-center p-8">
                                <div className={`${styles.poleIcon} ${styles.financeIcon}`}>
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3">{t('home.poles.finance.title')}</h3>
                                <p className="mb-6 text-gray-600">{t('home.poles.finance.description')}</p>
                                <Link href="/services/finance">
                                    <Button variant="ghost" size="sm" rightIcon={<span>→</span>}>
                                        {t('common.learnMore')}
                                    </Button>
                                </Link>
                            </CardBody>
                        </Card>

                        {/* Industrie Pole */}
                        <Card variant="elevated" className={styles.poleCard}>
                            <CardBody className="text-center p-8">
                                <div className={`${styles.poleIcon} ${styles.industrieIcon}`}>
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M2 20h20M5 20V8l5 4V8l5 4V8l5 4v12" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3">{t('home.poles.industrie.title')}</h3>
                                <p className="mb-6 text-gray-600">{t('home.poles.industrie.description')}</p>
                                <Link href="/services/industrie">
                                    <Button variant="ghost" size="sm" rightIcon={<span>→</span>}>
                                        {t('common.learnMore')}
                                    </Button>
                                </Link>
                            </CardBody>
                        </Card>

                        {/* Commerce Pole */}
                        <Card variant="elevated" className={styles.poleCard}>
                            <CardBody className="text-center p-8">
                                <div className={`${styles.poleIcon} ${styles.commerceIcon}`}>
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                        <polyline points="9,22 9,12 15,12 15,22" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-3">{t('home.poles.commerce.title')}</h3>
                                <p className="mb-6 text-gray-600">{t('home.poles.commerce.description')}</p>
                                <Link href="/services/commerce">
                                    <Button variant="ghost" size="sm" rightIcon={<span>→</span>}>
                                        {t('common.learnMore')}
                                    </Button>
                                </Link>
                            </CardBody>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className={`section ${styles.statsSection} py-20`}>
                <div className="container mx-auto px-4">
                    <h2 className="text-center text-white text-3xl font-bold mb-12">{t('home.stats.title')}</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="stat-item text-center">
                            <div className={styles.statNumber}>
                                <AnimatedCounter end={15} suffix="+" />
                            </div>
                            <div className={styles.statLabel}>{t('home.stats.yearsExperience')}</div>
                        </div>
                        <div className="stat-item text-center">
                            <div className={styles.statNumber}>
                                <AnimatedCounter end={500} suffix="+" duration={2500} />
                            </div>
                            <div className={styles.statLabel}>{t('home.stats.projectsCompleted')}</div>
                        </div>
                        <div className="stat-item text-center">
                            <div className={styles.statNumber}>
                                <AnimatedCounter end={1000} suffix="+" duration={3000} />
                            </div>
                            <div className={styles.statLabel}>{t('home.stats.satisfiedClients')}</div>
                        </div>
                        <div className="stat-item text-center">
                            <div className={styles.statNumber}>
                                <AnimatedCounter end={5} />
                            </div>
                            <div className={styles.statLabel}>{t('home.stats.countries')}</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="section py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-primary">{t('home.testimonials.title')}</h2>
                        <p className="text-muted">{t('home.testimonials.subtitle')}</p>
                    </div>

                    <TestimonialCarousel
                        testimonials={[
                            {
                                id: 1,
                                name: "Jean Dupont",
                                role: "Directeur, ABC Construction",
                                content: "Men Africa Company nous a accompagnés dans notre projet de construction avec un béton de qualité exceptionnelle. Service professionnel et livraison dans les délais."
                            },
                            {
                                id: 2,
                                name: "Marie Koné",
                                role: "Promotrice Immobilière",
                                content: "Leur expertise financière nous a permis de structurer notre investissement de manière optimale. Je recommande vivement leurs services."
                            },
                            {
                                id: 3,
                                name: "Ahmed Cissé",
                                role: "CEO, Ivoire Logistics",
                                content: "Un partenaire fiable pour tous nos besoins d'approvisionnement industriel. Une réactivité exemplaire."
                            }
                        ]}
                    />
                </div>
            </section>

            {/* CTA Section */}
            <section className={`${styles.ctaSection} py-24`}>
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-white text-3xl font-bold mb-4">{t('home.cta.title')}</h2>
                    <p className="text-white mb-8 text-xl opacity-90">{t('home.cta.subtitle')}</p>
                    <div className={styles.ctaButtons}>
                        <Link href="/contact">
                            <Button variant="secondary" size="lg" className="bg-primary text-white hover:bg-white hover:text-primary border-transparent">
                                {t('home.cta.buttonPrimary')}
                            </Button>
                        </Link>
                        <Link href="/contact#appointment">
                            <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-accent">
                                {t('home.cta.buttonSecondary')}
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
