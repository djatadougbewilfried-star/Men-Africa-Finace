import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui';

export async function generateStaticParams() {
    // Static paths for demo posts
    return [
        { slug: 'importance-du-beton-de-qualite' },
        { slug: 'financer-votre-projet-immobilier' },
        { slug: 'logistique-import-export' },
    ];
}

export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>;
}) {
    const { locale, slug } = await params;
    setRequestLocale(locale);

    return (
        <div className="container mx-auto px-4 py-20 text-center">
            <h1 className="text-3xl font-bold mb-4">Article: {slug}</h1>
            <p className="text-gray-500 mb-8">Contenu complet de l&apos;article à venir.</p>
            <Link href="/blog">
                <Button variant="outline">← Retour au blog</Button>
            </Link>
        </div>
    );
}
