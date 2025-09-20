import React from 'react';
import clsx from 'clsx';

interface StepperProps {
    totalSteps: number;
    currentStep: number; // mulai dari 1
}

export default function Stepper({ totalSteps, currentStep }: StepperProps) {
    return (
        <div className="flex gap-4 justify-center">
            {Array.from({ length: totalSteps }).map((_, idx) => {
                const step = idx + 1;
                return (
                    <div
                        key={step}
                        className={clsx(
                            'h-1 w-25 rounded-full transition-colors shadow-[0px_2px_3.1px_0px_#0000001A]',
                            step === currentStep
                                ? 'bg-brand-primary'
                                : 'bg-brand-third'
                        )}
                    />
                );
            })}
        </div>
    );
}
