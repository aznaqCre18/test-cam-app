import React from 'react';
import clsx from 'clsx';

type HeadingWithBackgroundProps = {
    title: string;
    className?: string;
};

const HeadingWithBackground: React.FC<HeadingWithBackgroundProps> = ({
    title,
    className,
}) => {
    return (
        <h1
            className={clsx(
                'text-4xl uppercase text-text-secondary font-bold bg-[linear-gradient(90deg,#F84B69_0%,#F57D99_100%)] px-16 py-5 text-center w-fit m-auto mt-10',
                className
            )}
        >
            {title}
        </h1>
    );
};

export default HeadingWithBackground;
