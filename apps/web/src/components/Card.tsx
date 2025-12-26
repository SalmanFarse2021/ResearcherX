import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass' | 'gradient' | 'elevated';
    hover?: boolean;
    glow?: boolean;
    children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    (
        {
            variant = 'default',
            hover = false,
            glow = false,
            className = '',
            children,
            ...props
        },
        ref
    ) => {
        const baseStyles = 'rounded-xl transition-all duration-300';

        const variantStyles = {
            default: 'bg-card border border-border shadow-sm',
            glass: 'glass-card',
            gradient: 'bg-gradient-to-br from-primary/10 to-purple-600/10 border border-primary/20',
            elevated: 'bg-card border border-border shadow-xl',
        };

        const hoverStyles = hover ? 'hover-lift cursor-pointer' : '';
        const glowStyles = glow ? 'animate-glow-pulse' : '';

        const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${glowStyles} ${className}`;

        return (
            <div ref={ref} className={combinedClassName} {...props}>
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';
