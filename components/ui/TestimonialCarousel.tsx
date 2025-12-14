'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardBody } from './Card';
import { Button } from './Button';

interface Testimonial {
    id: number;
    name: string;
    role: string;
    content: string;
    avatar?: string;
}

interface TestimonialCarouselProps {
    testimonials: Testimonial[];
}

export default function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden py-10">
                <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {testimonials.map((t) => (
                        <div key={t.id} className="w-full flex-shrink-0 px-4">
                            <Card variant="glass" className="h-full bg-white/50 backdrop-blur-sm border-white/20">
                                <CardBody className="p-8 text-center">
                                    <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center text-2xl font-bold text-gray-400 relative overflow-hidden">
                                        {t.avatar ? (
                                            <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                                        ) : (
                                            t.name.charAt(0)
                                        )}
                                    </div>
                                    <p className="text-xl italic text-gray-700 mb-6">"{t.content}"</p>
                                    <div>
                                        <h4 className="font-bold text-primary">{t.name}</h4>
                                        <p className="text-sm text-gray-500">{t.role}</p>
                                    </div>
                                </CardBody>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>

            {/* Controls */}
            <div className="absolute top-1/2 -left-4 -translate-y-1/2 z-10">
                <Button variant="outline" size="sm" onClick={prev} className="rounded-full w-10 h-10 p-0 flex items-center justify-center bg-white border-gray-200 shadow-lg hover:border-accent">
                    ←
                </Button>
            </div>
            <div className="absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                <Button variant="outline" size="sm" onClick={next} className="rounded-full w-10 h-10 p-0 flex items-center justify-center bg-white border-gray-200 shadow-lg hover:border-accent">
                    →
                </Button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-4">
                {testimonials.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={`w-3 h-3 rounded-full transition-colors ${i === currentIndex ? 'bg-accent' : 'bg-gray-300'}`}
                        aria-label={`Go to slide ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
