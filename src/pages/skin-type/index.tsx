import React from 'react';
import Link from 'next/link';

import Button from '@/components/Button';
import HeadingWithBackground from '@/components/HeadingWithBackground';
import SelectSkinType from '@/components/SelectSkinType';
import Footer from '@/components/ui/Footer';
import HeaderSection from '@/components/ui/Header';

export const skinTypes = [
    {
        label: 'Oily & Prone to Shine',
        value: 'oily',
    },
    {
        label: 'Dry & Sensitive',
        value: 'dry_sensitive',
    },
    {
        label: 'Combination (Oily T-zone, Dry Cheeks)',
        value: 'combination',
    },
    {
        label: 'Normal & Balanced',
        value: 'normal',
    },
    {
        label: 'Mature / Concerned with Aging',
        value: 'mature',
    },
];

const SkinTypePage = () => {
    return (
        <main className="h-screen w-screen px-16 pt-[88px] pb-9 flex flex-col">
            <HeaderSection currentStep={2} />
            <div className="flex flex-col">
                <div className="mb-15">
                    <HeadingWithBackground
                        title="WHAT’S YOUR SKIN TYPE?"
                        className="text-[48px] px-[64px] font-medium"
                    />
                    <p className="text-center text-[32px] m-auto mt-4 font-light">
                        Help us get to know you better
                    </p>
                </div>
                <div className="px-16 mb-16">
                    <div className="flex flex-col gap-9">
                        <SelectSkinType name="skinType" options={skinTypes} />
                    </div>
                </div>
                <Link href="/selfie" className="m-auto mb-14">
                    <Button>Next</Button>
                </Link>
            </div>
            <div className="grow" />
            <Footer isDark />
        </main>
    );
};

export default SkinTypePage;
