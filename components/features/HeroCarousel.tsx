'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { Button } from '@/components/ui';

const images = [
    {
        src: '/images/hero/corporate.png',
        key: 'corporate',
        titleKey: 'home.hero.title',
        subtitleKey: 'home.hero.subtitle',
        link: '/about'
    },
    {
        src: '/images/hero/finance.png',
        key: 'finance',
        title: 'home.poles.finance.title',
        subtitle: 'home.poles.finance.description',
        link: '/services/finance'
    },
    {
        src: '/images/hero/industry.png',
        key: 'industry',
        title: 'home.poles.industrie.title',
        subtitle: 'home.poles.industrie.description',
        link: '/services/industrie'
    },
    {
        src: '/images/hero/commerce.png',
        key: 'commerce',
        title: 'home.poles.commerce.title',
        subtitle: 'home.poles.commerce.description',
        link: '/services/commerce'
    },
];

export default function HeroCarousel() {
    const t = useTranslations();
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 5000); // 5 seconds per slide
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-gray-900">
            {/* Slides */}
            <AnimatePresence initial={false} mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className="absolute inset-0"
                >
                    <Image
                        src={images[currentIndex].src}
                        alt="Hero Background"
                        fill
                        priority
                        className="object-cover"
                        quality={90}
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="absolute inset-0 flex items-center">
                <div className="container mx-auto px-4 z-10">
                    <div className="max-w-2xl text-white">
                        <motion.h1
                            key={`title-${currentIndex}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
                        >
                            {/* Dynamically translate based on key type */}
                            {images[currentIndex].titleKey ? t(images[currentIndex].titleKey) : t(images[currentIndex].title || 'home.hero.title')}
                        </motion.h1>
                        <motion.p
                            key={`sub-${currentIndex}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.8 }}
                            className="text-xl md:text-2xl mb-10 text-gray-200"
                        >
                            {images[currentIndex].subtitleKey ? t(images[currentIndex].subtitleKey) : t(images[currentIndex].subtitle || 'home.hero.subtitle')}
                        </motion.p>
                        <motion.div
                            key={`cta-${currentIndex}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.8 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Button
                                size="lg"
                                variant="primary"
                                onClick={() => router.push(images[currentIndex].link || "/services")}
                            >
                                {t('home.hero.cta')}
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="text-white border-white hover:bg-white/20"
                                onClick={() => router.push('/contact')}
                            >
                                {t('home.hero.ctaSecondary')}
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {images.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-accent w-8' : 'bg-white/50 hover:bg-white'
                            }`}
                        aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
            </div>

            {/* Navigation Arrows (Optional, maybe hidden on mobile) */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-sm transition-colors hidden md:block"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-sm transition-colors hidden md:block"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
            </button>
        </div>
    );
}
