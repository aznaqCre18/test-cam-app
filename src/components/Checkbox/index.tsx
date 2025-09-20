import React from 'react';
import { FieldError } from 'react-hook-form';

interface CheckboxFieldProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    name: string;
    label?: string;
    error?: FieldError;
    required?: boolean;
}

export default function CheckboxField({
    name,
    label,
    error,
    required,
    ...props
}: CheckboxFieldProps) {
    return (
        <label
            htmlFor={name}
            className="flex items-center gap-4 cursor-pointer select-none relative"
        >
            {/* Checkbox hidden */}
            <input type="checkbox" className="peer hidden" {...props} />

            {/* Kotak */}
            <span
                className="w-8 h-8 min-w-8 min-h-8 flex items-center justify-center rounded-md border border-gray-400 
                   peer-checked:border-brand-primary peer-checked:text-brand-primary transition-colors"
            />

            {/* Centang */}
            <svg
                className="hidden w-6 h-6 absolute left-[4px] top-1/2 -translate-y-1/2 peer-checked:block text-brand-primary"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                />
            </svg>

            {/* Label */}
            {label && (
                <span className="text-text-primary text-2xl font-bold">
                    {label}
                </span>
            )}

            {/* Error */}
            {error && (
                <p className="ml-2 text-sm text-red-500">{error.message}</p>
            )}
        </label>
    );
}
