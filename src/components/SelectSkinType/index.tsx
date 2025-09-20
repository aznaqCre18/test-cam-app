import React, { useState } from 'react';
import clsx from 'clsx';

interface Option {
    label: string;
    value: string;
}

interface SelectSkinTypeProps {
    options: Option[];
    defaultValue?: string;
    onChange?: (value: string) => void;
    className?: string;
    name: string;
}

export default function SelectSkinType({
    options,
    defaultValue = '',
    onChange,
    className,
    name,
}: SelectSkinTypeProps) {
    const [selected, setSelected] = useState<string>(defaultValue);

    const handleChange = (value: string) => {
        console.log('Selected:', value);
        setSelected(value);
        onChange?.(value);
    };

    return (
        <div className={clsx('flex flex-col gap-6', className)}>
            {options.map((option) => {
                const id = `${name}-${option.value}`;
                return (
                    <label
                        htmlFor={id}
                        key={option.value}
                        className={clsx(
                            'cursor-pointer select-none h-[104px] rounded-2xl border transition-all',
                            'text-[32px] font-medium text-text-primary shadow-[0px_2.28px_7.53px_0px_#00000026] flex items-center px-6 bg-white',
                            selected === option.value
                                ? 'border-2 border-brand-primary'
                                : 'border-none'
                        )}
                    >
                        <input
                            id={id}
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={selected === option.value}
                            onChange={() => handleChange(option.value)}
                            className="hidden"
                        />
                        {option.label}
                    </label>
                );
            })}
        </div>
    );
}
