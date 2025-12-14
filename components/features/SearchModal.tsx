'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Modal, Input, Button } from '@/components/ui';

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const SEARCH_RESULTS = [
    { title: "Finance & Investissement", href: "/services/finance", category: "Service" },
    { title: "Industrie & Béton", href: "/services/industrie", category: "Service" },
    { title: "Commerce & Approvisionnement", href: "/services/commerce", category: "Service" },
    { title: "À Propos de Nous", href: "/about", category: "Page" },
    { title: "Contactez-nous", href: "/contact", category: "Page" },
    { title: "Calculateur de Béton", href: "/configurator", category: "Outil" },
    { title: "Simulateur de Crédit", href: "/simulator", category: "Outil" },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const t = useTranslations('common');
    const [query, setQuery] = useState('');
    const [results, setResults] = useState(SEARCH_RESULTS);

    useEffect(() => {
        if (query.trim() === '') {
            setResults([]);
        } else {
            const filtered = SEARCH_RESULTS.filter(item =>
                item.title.toLowerCase().includes(query.toLowerCase())
            );
            setResults(filtered);
        }
    }, [query]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" title={t('search')}>
            <div className="p-4">
                <Input
                    placeholder="Rechercher un service, une page..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoFocus
                    leftIcon={
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    }
                    className="text-lg py-3"
                />

                <div className="mt-8">
                    {query.trim() === '' ? (
                        <p className="text-gray-500 text-center">Commencez à taper pour rechercher...</p>
                    ) : results.length > 0 ? (
                        <div className="space-y-2">
                            {results.map((result, index) => (
                                <Link
                                    key={index}
                                    href={result.href}
                                    onClick={onClose}
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all"
                                >
                                    <span className="font-medium text-primary">{result.title}</span>
                                    <span className="text-xs text-gray-400 uppercase tracking-wider bg-gray-100 px-2 py-1 rounded">{result.category}</span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 text-center">{t('noResults')}</p>
                    )}
                </div>
            </div>
        </Modal>
    );
}
