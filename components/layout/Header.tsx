'use client';

/**
 * Men Africa Company - Header Component
 * Premium navigation with mobile menu
 */

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import SearchModal from '@/components/features/SearchModal';
import styles from './Header.module.css';

export function Header() {
    const t = useTranslations('nav');
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const navItems = [
        { href: '/', label: t('home') },
        {
            href: '/services',
            label: t('services'),
            children: [
                { href: '/services/finance', label: t('finance') },
                { href: '/services/industrie', label: t('industrie') },
                { href: '/services/commerce', label: t('commerce') },
            ]
        },
        { href: '/about', label: t('about') },
        { href: '/blog', label: t('blog') },
        { href: '/contact', label: t('contact') },
    ];

    const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                {/* Logo */}
                {/* Logo */}
                <Link href="/" className="flex items-center shrink-0">
                    <div className="relative w-[180px] h-[60px]">
                        <Image
                            src="/logo.jpg"
                            alt="Men Africa Company"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.desktopNav}>
                    {navItems.map((item) => (
                        <div key={item.href} className={styles.navItem}>
                            <Link
                                href={item.href}
                                className={cn(styles.navLink, isActive(item.href) && styles.active)}
                            >
                                {item.label}
                                {item.children && (
                                    <svg className={styles.chevron} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                )}
                            </Link>
                            {item.children && (
                                <div className={styles.dropdown}>
                                    {item.children.map((child) => (
                                        <Link
                                            key={child.href}
                                            href={child.href}
                                            className={cn(styles.dropdownLink, isActive(child.href) && styles.active)}
                                        >
                                            {child.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Actions */}
                <div className={styles.actions}>
                    {/* Search Trigger */}
                    <button
                        onClick={() => setIsSearchOpen(true)}
                        className="p-2 text-primary hover:text-accent transition-colors mr-2"
                        aria-label="Rechercher"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </button>

                    {/* Language Switcher */}
                    <div className={styles.langSwitcher}>
                        <Link href={pathname} locale="fr" className={styles.langLink}>FR</Link>
                        <span className={styles.langDivider}>|</span>
                        <Link href={pathname} locale="en" className={styles.langLink}>EN</Link>
                    </div>

                    {/* User / Dashboard Link */}
                    <Link href="/dashboard" className="p-2 text-primary hover:text-accent transition-colors mr-2" aria-label="Espace Client">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    </Link>

                    {/* CTA Button */}
                    <Link href="/contact" className={styles.ctaButton}>
                        {t('contact')}
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={styles.mobileToggle}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-expanded={isMobileMenuOpen}
                        aria-label="Menu"
                    >
                        <span className={cn(styles.hamburger, isMobileMenuOpen && styles.open)} />
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <nav className={cn(styles.mobileNav, isMobileMenuOpen && styles.open)}>
                {navItems.map((item) => (
                    <div key={item.href}>
                        <Link
                            href={item.href}
                            className={cn(styles.mobileNavLink, isActive(item.href) && styles.active)}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {item.label}
                        </Link>
                        {item.children && (
                            <div className={styles.mobileSubmenu}>
                                {item.children.map((child) => (
                                    <Link
                                        key={child.href}
                                        href={child.href}
                                        className={cn(styles.mobileSubmenuLink, isActive(child.href) && styles.active)}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {child.label}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
                <div className={styles.mobileLang}>
                    <Link href={pathname} locale="fr" className={styles.langLink}>Français</Link>
                    <Link href={pathname} locale="en" className={styles.langLink}>English</Link>
                </div>
                <div className="p-4 border-t border-gray-100">
                    <Link href="/dashboard" className="flex items-center gap-2 text-primary font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                        Espace Client
                    </Link>
                </div>
            </nav>
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </header>
    );
}

export default Header;
