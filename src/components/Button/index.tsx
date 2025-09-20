import React, { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

import styles from './button.module.css';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
    disabled?: boolean;
    width?: number | string;
    height?: number | string;
    radius?: number | string;
    innerRadius?: number | string;
    innerPadding?: number | string;
}

export default function Button({
    children,
    width = 720,
    height = 120,
    radius = 32,
    innerRadius = 28,
    innerPadding = 6,
    disabled,
    className,
    ...props
}: Props) {
    return (
        <button
            type="button"
            style={{
                width,
                height,
                borderRadius: radius,
                padding: innerPadding,
            }}
            className={clsx(
                disabled
                    ? styles.buttonContainerDisable
                    : styles.buttonContainer,
                className
            )}
            {...props}
        >
            <div
                className={
                    disabled ? styles.innerButtonDisable : styles.innerButton
                }
                style={{ borderRadius: innerRadius }}
            >
                {children}
            </div>
        </button>
    );
}
