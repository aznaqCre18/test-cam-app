import Head from 'next/head';
import Link from 'next/link';

import Button from '@/components/Button';
import HeadingWithBackground from '@/components/HeadingWithBackground';
import Footer from '@/components/ui/Footer';
import HeaderSection from '@/components/ui/Header';

export default function Home() {
    return (
        <>
            <Head>
                <title>Home</title>
            </Head>
            <main className="h-screen w-screen px-16 pt-[88px] pb-9 bg-[url('/assets/images/hero-model.png')] bg-no-repeat bg-right-bottom bg-contain flex flex-col">
                <HeaderSection isShowStepper={false} isShowBackButton={false} />
                <HeadingWithBackground
                    title="Skin Analyzer"
                    className="text-[88px] px-[88px]"
                />
                <p className="text-center text-[32px] w-[80%] m-auto mt-4 font-light">
                    Get initial check of your{' '}
                    <b className="font-bold">skin condition</b> using our{' '}
                    <b className="font-bold">new AI technology</b>
                </p>
                <div className="grow" />
                <Link href="/profile" className="m-auto mb-14">
                    <Button>START NOW</Button>
                </Link>
                <Footer isDark={false} />
            </main>
        </>
    );
}
