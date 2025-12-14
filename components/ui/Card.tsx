'use client';

/**
 * Men Africa Company - Card Component
 * Premium card with glassmorphism and hover effects
 */

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import styles from './Card.module.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass' | 'elevated' | 'bordered';
    hover?: boolean;
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    (
        {
            className,
            variant = 'default',
            hover = true,
            padding = 'md',
            children,
            ...props
        },
        ref
    ) => {
        return (
            <div
                ref={ref}
                className={cn(
                    styles.card,
                    styles[variant],
                    styles[`padding-${padding}`],
                    hover && styles.hoverable,
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';

// Card Header
export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> { }

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div ref={ref} className={cn(styles.cardHeader, className)} {...props}>
                {children}
            </div>
        );
    }
);

CardHeader.displayName = 'CardHeader';

// Card Title
export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
    ({ className, as: Component = 'h3', children, ...props }, ref) => {
        return (
            <Component ref={ref} className={cn(styles.cardTitle, className)} {...props}>
                {children}
            </Component>
        );
    }
);

CardTitle.displayName = 'CardTitle';

// Card Description
export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> { }

const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <p ref={ref} className={cn(styles.cardDescription, className)} {...props}>
                {children}
            </p>
        );
    }
);

CardDescription.displayName = 'CardDescription';

// Card Body
export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> { }

const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div ref={ref} className={cn(styles.cardBody, className)} {...props}>
                {children}
            </div>
        );
    }
);

CardBody.displayName = 'CardBody';

// Card Footer
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> { }

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div ref={ref} className={cn(styles.cardFooter, className)} {...props}>
                {children}
            </div>
        );
    }
);

CardFooter.displayName = 'CardFooter';

// Card Image
export interface CardImageProps extends HTMLAttributes<HTMLDivElement> {
    src: string;
    alt: string;
    aspectRatio?: 'square' | 'video' | 'wide';
}

const CardImage = forwardRef<HTMLDivElement, CardImageProps>(
    ({ className, src, alt, aspectRatio = 'video', ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(styles.cardImage, styles[`aspect-${aspectRatio}`], className)}
                {...props}
            >
                <img src={src} alt={alt} />
            </div>
        );
    }
);

CardImage.displayName = 'CardImage';

export { Card, CardHeader, CardTitle, CardDescription, CardBody, CardFooter, CardImage };
export default Card;
