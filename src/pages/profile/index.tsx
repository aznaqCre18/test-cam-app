import React from 'react';
import Link from 'next/link';

import Button from '@/components/Button';
import CheckboxField from '@/components/Checkbox';
import HeadingWithBackground from '@/components/HeadingWithBackground';
import InputField from '@/components/InputField';
import Footer from '@/components/ui/Footer';
import HeaderSection from '@/components/ui/Header';

const ProfilePage = () => {
    return (
        <main className="h-screen w-screen px-16 pt-[88px] pb-9 flex flex-col">
            <HeaderSection currentStep={1} />
            <div className="flex flex-col">
                <div className="mb-15">
                    <HeadingWithBackground
                        title="Fill In The Data Below"
                        className="text-[48px] px-[64px] font-medium"
                    />
                    <p className="text-center text-[32px] m-auto mt-4 font-light">
                        Your information is <b className="font-bold">safe</b>{' '}
                        with Us
                    </p>
                </div>
                <div className="px-16 mb-8">
                    <div className="flex flex-col gap-9">
                        <InputField
                            label="Nama"
                            name="name"
                            required
                            placeholder="Insert your name"
                        />
                        <InputField
                            label="Email"
                            name="email"
                            required
                            placeholder="Insert your email"
                        />
                        <InputField
                            label="Phone Number"
                            name="phoneNumber"
                            required
                            placeholder="Insert your phone number"
                        />
                        <CheckboxField
                            name="agreement"
                            label="By checking this box, I confirm that I have read and understood the information provided."
                            required
                        />
                    </div>
                </div>
                <Link href="/skin-type" className="m-auto mb-14">
                    <Button>Next</Button>
                </Link>
            </div>
            <div className="grow" />
            <Footer isDark />
        </main>
    );
};

export default ProfilePage;
