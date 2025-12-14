import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card, CardBody, Badge, Button } from '@/components/ui';

export const metadata = {
    title: 'Blog & Actualités - Men Africa Company',
};

export default async function BlogPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <BlogContent />;
}

function BlogContent() {
    const t = useTranslations('blog');

    // Placeholder data for blog posts (move to separate file later)
    const posts = [
        {
            id: 1,
            slug: 'importance-du-beton-de-qualite',
            title: 'L\'importance du béton de qualité dans la construction durable',
            excerpt: 'Découvrez pourquoi le choix du béton est crucial pour la longévité de vos infrastructures en Afrique de l\'Ouest.',
            category: 'industrie',
            date: '2024-03-15',
            image: '/images/blog/concrete-quality.jpg',
            author: 'Jean Koffi'
        },
        {
            id: 2,
            slug: 'financer-votre-projet-immobilier',
            title: 'Comment financer votre projet immobilier en 2024',
            excerpt: 'Guide complet sur les solutions de financement disponibles pour les promoteurs en Côte d\'Ivoire.',
            category: 'finance',
            date: '2024-03-10',
            image: '/images/blog/finance-project.jpg',
            author: 'Marie Yéo'
        },
        {
            id: 3,
            slug: 'logistique-import-export',
            title: 'Optimiser votre chaîne logistique import-export',
            excerpt: 'Les meilleures pratiques pour réduire les coûts et les délais dans vos échanges commerciaux internationaux.',
            category: 'commerce',
            date: '2024-03-05',
            image: '/images/blog/logistics.jpg',
            author: 'Ahmed Diallo'
        }
    ];

    const getCategoryColor = (category: string) => {
        switch (category) {
            case 'finance': return 'primary';
            case 'industrie': return 'secondary';
            case 'commerce': return 'warning';
            default: return 'default';
        }
    };

    return (
        <div className="pb-20">
            {/* Hero */}
            <section className="bg-primary text-white py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold mb-4 animate-fade-in-up">{t('title')}</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto animate-fade-in-up delay-100">
                        {t('subtitle')}
                    </p>
                </div>
            </section>

            {/* Categories Filter (Visual only for now) */}
            <section className="container mx-auto px-4 py-10">
                <div className="flex flex-wrap justify-center gap-4 mb-3">
                    <Button variant="primary" size="sm" className="rounded-full">{t('categories.all')}</Button>
                    <Button variant="outline" size="sm" className="rounded-full border-gray-300 text-gray-600 hover:border-primary hover:text-white">{t('categories.finance')}</Button>
                    <Button variant="outline" size="sm" className="rounded-full border-gray-300 text-gray-600 hover:border-primary hover:text-white">{t('categories.industrie')}</Button>
                    <Button variant="outline" size="sm" className="rounded-full border-gray-300 text-gray-600 hover:border-primary hover:text-white">{t('categories.commerce')}</Button>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <Card key={post.id} variant="elevated" className={`hover:transform hover:-translate-y-2 transition-all duration-300 animate-fade-in-up delay-${(index + 1) * 100}`}>
                            {/* Image Placeholder */}
                            <div className="h-48 bg-gray-200 w-full relative">
                                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                                    Image Placeholder
                                </div>
                            </div>

                            <CardBody className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <Badge variant={getCategoryColor(post.category) as any}>
                                        {t(`categories.${post.category}`)}
                                    </Badge>
                                    <span className="text-sm text-gray-500">{post.date}</span>
                                </div>

                                <h3 className="text-xl font-bold mb-3 line-clamp-2">
                                    <Link href={`/blog/${post.slug}`} className="hover:text-accent transition-colors">
                                        {post.title}
                                    </Link>
                                </h3>

                                <p className="text-gray-600 mb-6 line-clamp-3">
                                    {post.excerpt}
                                </p>

                                <div className="flex items-center justify-between mt-auto">
                                    <span className="text-sm font-medium text-gray-500">{t('by')} {post.author}</span>
                                    <Link href={`/blog/${post.slug}`}>
                                        <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent text-accent hover:text-accent-dark">
                                            {t('readMore')} →
                                        </Button>
                                    </Link>
                                </div>
                            </CardBody>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="container mx-auto px-4 py-20">
                <Card variant="default" className="bg-primary text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <CardBody className="p-12 relative z-10 text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold mb-4">{t('newsletter.title')}</h2>
                        <p className="opacity-90 mb-8 text-lg">{t('newsletter.subtitle')}</p>

                        <form className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder={t('newsletter.email')}
                                className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent"
                                required
                            />
                            <Button type="submit" variant="primary" size="lg" className="rounded-full px-8 bg-accent text-white hover:bg-white hover:text-primary border-none">
                                {t('newsletter.subscribe')}
                            </Button>
                        </form>
                    </CardBody>
                </Card>
            </section>
        </div>
    );
}
