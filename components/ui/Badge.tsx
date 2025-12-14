'use client';

/**
 * Men Africa Company - Badge Component
 * Status indicators and labels
 */

import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import styles from './Badge.module.css';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
    size?: 'sm' | 'md' | 'lg';
}

export function Badge({
    className,
    variant = 'default',
    size = 'md',
    children,
    ...props
}: BadgeProps) {
    return (
        <span
            className={cn(styles.badge, styles[variant], styles[size], className)}
            {...props}
        >
            {children}
        </span>
    );
}

export default Badge;
