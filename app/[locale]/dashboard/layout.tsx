import { setRequestLocale } from 'next-intl/server';
import { DashboardLayout } from '@/components/layout';

export default async function Layout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <DashboardLayout>{children}</DashboardLayout>;
}
