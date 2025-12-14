import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Card, CardBody, Badge } from '@/components/ui';

export default async function OrdersPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <OrdersContent />;
}

function OrdersContent() {
    const t = useTranslations('dashboard.orders');

    const orders = [
        { id: 'CMD-2023-003', date: '25/11/2023', product: 'Béton B25', quantity: '15 m3', total: '1,500,000 FCFA', status: 'En cours', statusVariant: 'warning' },
        { id: 'CMD-2023-002', date: '12/11/2023', product: 'Gravier 5/15', quantity: '20 Tonnes', total: '400,000 FCFA', status: 'Livré', statusVariant: 'success' },
        { id: 'CMD-2023-001', date: '01/11/2023', product: 'Sable lagunaire', quantity: '10 Tonnes', total: '150,000 FCFA', status: 'Livré', statusVariant: 'success' },
        { id: 'QT-2023-042', date: '05/10/2023', product: 'Béton Hydrofuge', quantity: '50 m3', total: 'En attente', status: 'Devis', statusVariant: 'primary' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">{t('title')}</h1>

            <Card variant="default">
                <CardBody className="p-0 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-4 font-medium text-gray-500">ID</th>
                                    <th className="p-4 font-medium text-gray-500">{t('date')}</th>
                                    <th className="p-4 font-medium text-gray-500">{t('product')}</th>
                                    <th className="p-4 font-medium text-gray-500">{t('quantity')}</th>
                                    <th className="p-4 font-medium text-gray-500">{t('total')}</th>
                                    <th className="p-4 font-medium text-gray-500">{t('status')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {orders.map((order) => (
                                    <tr key={order.id} className="hover:bg-gray-50">
                                        <td className="p-4 font-bold text-gray-900">{order.id}</td>
                                        <td className="p-4 text-gray-600">{order.date}</td>
                                        <td className="p-4">{order.product}</td>
                                        <td className="p-4">{order.quantity}</td>
                                        <td className="p-4 font-medium">{order.total}</td>
                                        <td className="p-4">
                                            <Badge variant={order.statusVariant as any}>{order.status}</Badge>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
