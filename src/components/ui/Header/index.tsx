import React from 'react';
import Image from 'next/image';

import Button from '@/components/Button';
import Stepper from '@/components/Stepper';

type HeaderSectionProps = {
    isShowStepper?: boolean;
    isShowBackButton?: boolean;
    currentStep?: number;
};

const HeaderSection: React.FC<HeaderSectionProps> = ({
    isShowBackButton = true,
    isShowStepper = true,
    currentStep,
}) => {
    return (
        <div className="flex items-center w-full">
            <div className="flex items-center gap-4">
                {isShowBackButton && (
                    <Button
                        width={64}
                        height={64}
                        innerPadding={3}
                        radius={19}
                        innerRadius={17}
                    >
                        <Image
                            src="/assets/icons/ic-back.svg"
                            alt="arrow-back"
                            width={32}
                            height={24}
                        />
                    </Button>
                )}
            </div>
            {/* Center slot: stepper */}
            <div className="flex-1 flex justify-center">
                {isShowStepper && (
                    <Stepper
                        currentStep={currentStep as number}
                        totalSteps={4}
                    />
                )}
            </div>
            <Image
                src="/assets/images/logo-labore.png"
                alt="logo-labore"
                width={128}
                height={64}
            />
        </div>
    );
};

export default HeaderSection;
