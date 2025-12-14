import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Card, CardBody, Badge } from '@/components/ui';

export default async function DashboardPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <DashboardContent />;
}

function DashboardContent() {
    const t = useTranslations('dashboard');

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-800">{t('overview.title')}</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title={t('overview.stats.ongoing')}
                    value="3"
                    icon="🕒"
                    trend="+1"
                    trendLabel={t('overview.stats.thisMonth')}
                />
                <StatCard
                    title={t('overview.stats.completed')}
                    value="12"
                    icon="✅"
                />
                <StatCard
                    title={t('overview.stats.spent')}
                    value="1.2M FCFA"
                    icon="💰"
                />
                <StatCard
                    title={t('overview.stats.documents')}
                    value="8"
                    icon="📄"
                />
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <Card variant="default" className="lg:col-span-2">
                    <CardBody className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">{t('overview.recentActivity')}</h2>
                            <button className="text-sm text-primary hover:underline">{t('overview.viewAll')}</button>
                        </div>

                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-primary">
                                        📦
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900">Commande #CMD-2023-00{i}</p>
                                        <p className="text-sm text-gray-500">Béton B25 - 15m3</p>
                                    </div>
                                    <Badge variant={i === 1 ? 'warning' : 'success'}>
                                        {i === 1 ? 'En cours' : 'Livré'}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </CardBody>
                </Card>

                {/* Quick Actions */}
                <Card variant="elevated">
                    <CardBody className="p-6">
                        <h2 className="text-xl font-bold mb-6">{t('overview.quickActions')}</h2>
                        <div className="space-y-3">
                            <ActionButton icon="➕" label={t('actions.newQuote')} href="/contact" />
                            <ActionButton icon="🏗️" label={t('actions.configureConcrete')} href="/configurator" />
                            <ActionButton icon="💰" label={t('actions.simulateFinancing')} href="/simulator" />
                            <ActionButton icon="📞" label={t('actions.contactSupport')} href="/contact" variant="outline" />
                        </div>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, trend, trendLabel }: any) {
    return (
        <Card variant="default">
            <CardBody className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                        <h3 className="text-2xl font-bold">{value}</h3>
                    </div>
                    <div className="text-2xl opacity-80">{icon}</div>
                </div>
                {trend && (
                    <div className="flex items-center text-sm">
                        <span className="text-green-500 font-medium bg-green-50 px-2 py-0.5 rounded mr-2">{trend}</span>
                        <span className="text-gray-400">{trendLabel}</span>
                    </div>
                )}
            </CardBody>
        </Card>
    );
}

function ActionButton({ icon, label, href, variant = 'primary' }: any) {
    // In a real app, this would be a Link or Button component
    const styles = variant === 'primary'
        ? "bg-gray-50 text-gray-700 hover:bg-primary hover:text-white border-transparent"
        : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary";

    return (
        <a href={href} className={`flex items-center gap-3 w-full p-3 rounded-lg border transition-all ${styles}`}>
            <span>{icon}</span>
            <span className="font-medium">{label}</span>
        </a>
    );
}
