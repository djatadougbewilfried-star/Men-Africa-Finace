'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from './Button';

export default function CookieBanner() {
    const t = useTranslations('common.cookies');
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookie-consent', 'declined');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] animate-fade-in-up">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-600 text-sm md:text-base text-center md:text-left">
                    {t('message')}
                </p>
                <div className="flex gap-3">
                    <Button variant="outline" size="sm" onClick={handleDecline}>
                        {t('decline')}
                    </Button>
                    <Button variant="primary" size="sm" onClick={handleAccept}>
                        {t('accept')}
                    </Button>
                </div>
            </div>
        </div>
    );
}
