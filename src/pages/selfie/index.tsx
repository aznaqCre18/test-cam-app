import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import Button from '@/components/Button';
import Camera from '@/components/Camera';
import HeadingWithBackground from '@/components/HeadingWithBackground';
import Footer from '@/components/ui/Footer';
import HeaderSection from '@/components/ui/Header';

const SelfiePage = () => {
    return (
        <main className="h-screen w-screen px-14 pt-[88px] pb-9 flex flex-col">
            <HeaderSection currentStep={3} />
            <div className="flex flex-col">
                <div className="mb-9">
                    <HeadingWithBackground
                        title="Lets Take a Selfie"
                        className="text-[48px] px-[64px] font-medium"
                    />
                    <p className="text-center text-[32px] m-auto mt-4 font-light">
                        Make Sure Your Face is Clearly Visible
                    </p>
                </div>
                <div className="w-[550px] m-auto">
                    <div className="mb-6">
                        <Camera />
                    </div>
                    <div className="flex gap-5 p-5 bg-[linear-gradient(91.12deg,#E9E9E9_-0.01%,#FFFFFF_20.5%,#E9E9E9_96.94%)] rounded-[22px] shadow-[0px_1px_3.3px_0px_#0000002E] mb-4">
                        <Image
                            src="/assets/icons/ic-alert.svg"
                            alt="ic-alert"
                            width={34}
                            height={34}
                        />
                        <p className="text-[20px]">
                            This selfie is just for one person <br /> make sure
                            only you are in the picture!
                        </p>
                    </div>
                </div>
                <Link href="/profile" className="m-auto mb-14">
                    <Button>TAKE A PHOTO</Button>
                </Link>
            </div>
            <div className="grow" />
            <Footer isDark />
        </main>
    );
};

export default SelfiePage;
