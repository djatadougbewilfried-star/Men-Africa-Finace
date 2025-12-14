import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Card, CardBody, Badge, Button } from '@/components/ui';

export default async function DocumentsPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <DocumentsContent />;
}

function DocumentsContent() {
    const t = useTranslations('dashboard.documents');

    const documents = [
        { id: 1, name: 'Facture #INV-2023-001', type: 'Facture', date: '10/10/2023', size: '250 KB' },
        { id: 2, name: 'Devis #QT-2023-042', type: 'Devis', date: '05/10/2023', size: '120 KB' },
        { id: 3, name: 'Contrat de prestation', type: 'Contrat', date: '01/10/2023', size: '1.5 MB' },
        { id: 4, name: 'Fiche technique - Béton B25', type: 'Technique', date: '15/09/2023', size: '500 KB' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">{t('title')}</h1>
                <Button variant="outline" size="sm" leftIcon={<span>📥</span>}>{t('downloadAll')}</Button>
            </div>

            <Card variant="default">
                <CardBody className="p-0 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 font-medium text-gray-500">{t('name')}</th>
                                <th className="p-4 font-medium text-gray-500">{t('type')}</th>
                                <th className="p-4 font-medium text-gray-500">{t('date')}</th>
                                <th className="p-4 font-medium text-gray-500 text-right">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {documents.map((doc) => (
                                <tr key={doc.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium flex items-center gap-3">
                                        <span className="text-xl">📄</span> {doc.name}
                                    </td>
                                    <td className="p-4">
                                        <Badge variant="secondary">{doc.type}</Badge>
                                    </td>
                                    <td className="p-4 text-gray-600">{doc.date}</td>
                                    <td className="p-4 text-right">
                                        <button className="text-primary hover:text-accent font-medium">
                                            📥 {t('download')}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardBody>
            </Card>
        </div>
    );
}
