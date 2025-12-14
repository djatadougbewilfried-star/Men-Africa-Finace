'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';

interface SidebarProps {
    className?: string;
    onClose?: () => void;
}

export function DashboardSidebar({ className, onClose }: SidebarProps) {
    const t = useTranslations('dashboard.nav');
    const pathname = usePathname();

    const navItems = [
        { href: '/dashboard', label: t('overview'), icon: '📊' },
        { href: '/dashboard/orders', label: t('orders'), icon: '📦' },
        { href: '/dashboard/documents', label: t('documents'), icon: '📄' },
        { href: '/dashboard/profile', label: t('profile'), icon: '👤' },
    ];

    const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

    return (
        <aside className={cn("bg-white border-r h-full flex flex-col", className)}>
            <div className="p-6 border-b">
                <Link href="/" className="text-2xl font-bold">
                    <span className="text-primary">Men</span>
                    <span className="text-accent">Africa</span>
                </Link>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                            isActive(item.href)
                                ? "bg-primary text-white"
                                : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                        )}
                    >
                        <span>{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t">
                <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 gap-3">
                    <span>🚪</span>
                    {t('logout')}
                </Button>
            </div>
        </aside>
    );
}
