import React, { useState } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    success?: boolean;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
    showCharCount?: boolean;
    maxCharCount?: number;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    (
        {
            label,
            error,
            success,
            icon,
            iconPosition = 'left',
            showCharCount,
            maxCharCount,
            className = '',
            value,
            ...props
        },
        ref
    ) => {
        const [isFocused, setIsFocused] = useState(false);
        const charCount = value ? String(value).length : 0;

        const baseInputStyles = 'w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground transition-all duration-300 focus:outline-none';

        const stateStyles = error
            ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-500/20'
            : success
                ? 'border-green-500 focus:border-green-600 focus:ring-4 focus:ring-green-500/20'
                : 'border-border focus:border-primary focus:ring-4 focus:ring-primary/20';

        const iconPaddingStyles = icon
            ? iconPosition === 'left'
                ? 'pl-12'
                : 'pr-12'
            : '';

        const combinedInputClassName = `${baseInputStyles} ${stateStyles} ${iconPaddingStyles} ${className}`;

        return (
            <div className="relative w-full">
                {label && (
                    <label
                        className={`absolute left-4 transition-all duration-300 pointer-events-none ${isFocused || value
                                ? '-top-2.5 text-xs bg-background px-2 text-primary font-medium'
                                : 'top-3 text-base text-muted-foreground'
                            }`}
                    >
                        {label}
                    </label>
                )}

                {icon && (
                    <div
                        className={`absolute top-1/2 -translate-y-1/2 ${iconPosition === 'left' ? 'left-4' : 'right-4'
                            } text-muted-foreground`}
                    >
                        {icon}
                    </div>
                )}

                <input
                    ref={ref}
                    className={combinedInputClassName}
                    value={value}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                />

                {showCharCount && maxCharCount && (
                    <div className="absolute -bottom-6 right-0 text-xs text-muted-foreground">
                        {charCount}/{maxCharCount}
                    </div>
                )}

                {error && (
                    <p className="mt-1 text-sm text-red-500 animate-in slide-in-from-top-1">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    success?: boolean;
    showCharCount?: boolean;
    maxCharCount?: number;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    (
        {
            label,
            error,
            success,
            showCharCount,
            maxCharCount,
            className = '',
            value,
            ...props
        },
        ref
    ) => {
        const [isFocused, setIsFocused] = useState(false);
        const charCount = value ? String(value).length : 0;

        const baseTextareaStyles = 'w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground transition-all duration-300 focus:outline-none resize-none';

        const stateStyles = error
            ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-500/20'
            : success
                ? 'border-green-500 focus:border-green-600 focus:ring-4 focus:ring-green-500/20'
                : 'border-border focus:border-primary focus:ring-4 focus:ring-primary/20';

        const combinedTextareaClassName = `${baseTextareaStyles} ${stateStyles} ${className}`;

        return (
            <div className="relative w-full">
                {label && (
                    <label
                        className={`absolute left-4 transition-all duration-300 pointer-events-none ${isFocused || value
                                ? '-top-2.5 text-xs bg-background px-2 text-primary font-medium'
                                : 'top-3 text-base text-muted-foreground'
                            }`}
                    >
                        {label}
                    </label>
                )}

                <textarea
                    ref={ref}
                    className={combinedTextareaClassName}
                    value={value}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                />

                {showCharCount && maxCharCount && (
                    <div className="absolute -bottom-6 right-0 text-xs text-muted-foreground">
                        {charCount}/{maxCharCount}
                    </div>
                )}

                {error && (
                    <p className="mt-1 text-sm text-red-500 animate-in slide-in-from-top-1">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Textarea.displayName = 'Textarea';
