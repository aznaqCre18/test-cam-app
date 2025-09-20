import React, { useRef } from 'react';
import Webcam from 'react-webcam';
import Image from 'next/image';

const Camera = () => {
    const webcamRef = useRef<Webcam>(null);
    return (
        <div className="relative w-[550px] h-[590px]">
            <Webcam
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                audio={false}
                className="rounded-3xl w-[550px] h-[590px] object-cover"
                mirrored
                videoConstraints={{ facingMode: 'user' }}
            />

            {/* Overlay (misalnya garis wajah dashed) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Image
                    src="/assets/images/overlay-camera.png"
                    alt="camera-overlay"
                    className="rounded-3xl border-4 border-brand-primary"
                    width={550}
                    height={590}
                    unoptimized
                />
            </div>

            <p className="absolute bottom-[74px] left-[100px] text-[18px] text-text-secondary">
                Ensure your entire face is within the circle.
            </p>
        </div>
    );
};

export default Camera;
