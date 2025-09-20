import React from 'react';
import { FieldError } from 'react-hook-form';
import clsx from 'clsx';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    name: string;
    error?: FieldError;
    required?: boolean;
}

export default function InputField({
    label,
    name,
    error,
    required,
    className,
    ...props
}: InputFieldProps) {
    return (
        <div className="w-full">
            {/* Label */}
            <label
                htmlFor={name}
                className="block text-[28px] font-medium text-text-primary mb-2"
            >
                {label}{' '}
                {required && (
                    <span className="text-red-500 font-normal">*</span>
                )}
            </label>

            {/* Input */}
            <input
                id={name}
                name={name}
                className={clsx(
                    'w-full rounded-[24px] px-6 py-4 text-[28px] text-text-primary h-24',
                    'bg-white shadow-[0px_2.28px_7.53px_0px_#00000026] focus:outline-none focus:ring-2 focus:ring-brand-primary',
                    'placeholder:font-light',
                    error && 'border border-red-500',
                    className
                )}
                {...props}
            />

            {/* Error message */}
            {error && (
                <p className="mt-2 text-sm text-red-500">{error.message}</p>
            )}
        </div>
    );
}
