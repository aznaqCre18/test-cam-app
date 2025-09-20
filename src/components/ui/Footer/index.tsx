import React from 'react';
import Image from 'next/image';

type FooterProps = {
    isDark?: boolean;
};

const Footer: React.FC<FooterProps> = ({ isDark = false }) => {
    return (
        <Image
            src={`/assets/images/logo-rolling-glory-${isDark ? 'dark' : 'light'}.png`}
            alt={`logo-rgb-${isDark ? 'dark' : 'light'}`}
            width={326}
            height={48}
            className="m-auto pb-6"
        />
    );
};

export default Footer;
