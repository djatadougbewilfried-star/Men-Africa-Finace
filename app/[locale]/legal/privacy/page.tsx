import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Card, CardBody } from '@/components/ui';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    return {
        title: locale === 'fr' ? 'Politique de Confidentialité - Men Africa Company' : 'Privacy Policy - Men Africa Company',
    };
}

export default async function PrivacyPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <div className="container mx-auto px-4 py-20 pb-32">
            <Card variant="default">
                <CardBody className="p-8 md:p-12">
                    <h1 className="text-3xl font-bold mb-8 text-primary">
                        {locale === 'fr' ? 'Politique de Confidentialité' : 'Privacy Policy'}
                    </h1>
                    <div className="prose max-w-none text-gray-700">
                        <p>{locale === 'fr'
                            ? "Cette page détaillera la politique de confidentialité de Men Africa Company, conformément aux exigences RGPD."
                            : "This page will detail Men Africa Company's privacy policy, in accordance with GDPR requirements."}
                        </p>
                        <p className="mt-4 italic text-gray-500">
                            {locale === 'fr' ? "(Contenu à venir)" : "(Content coming soon)"}
                        </p>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
