'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'

export default function Entertainment() {
    const [isMuted, setIsMuted] = useState(true)
    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = isMuted
        }
    }, [isMuted])

    return (
        <main className="min-h-screen bg-black text-white">
            {/* Section 1: Full-screen video */}
            <section className="relative w-full h-screen overflow-hidden">
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    playsInline
                    muted={isMuted}
                    className="w-full h-full object-cover"
                >
                    <source src="/entertainment/video.mp4" type="video/mp4" />
                </video>
                <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="absolute bottom-5 right-5 bg-black/50 text-white border-none p-2.5 rounded-full cursor-pointer text-xl flex items-center justify-center hover:bg-black/70 transition-colors z-20"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                    {isMuted ? '🔇' : '🔊'}
                </button>
            </section>

            {/* Section 2: Face image and text (horizontal on desktop, vertical on mobile) */}
            <section className="w-full min-h-screen flex flex-col lg:flex-row">
                {/* Face image - left on desktop, top on mobile */}
                <div className="w-full lg:w-1/2 relative h-[50vh] lg:h-screen">
                    <Image
                        src="/entertainment/face.jpg"
                        alt="Face"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Text content - right on desktop, bottom on mobile */}
                <div className="w-full lg:w-1/2 bg-[#1a1a1a] flex items-center justify-center p-10 lg:p-20">
                    <div className="max-w-2xl text-white">
                        <h1 className="text-4xl md:text-5xl font-bold font-fjalla mb-6 text-elev8-cyan">
                            THE NORTH FACE | URBAN EXPLORATION
                        </h1>
                        <div className="text-base md:text-lg font-jost leading-relaxed mb-8 text-gray-300 space-y-4">
                            <p>
                                We embarked on a mission to redefine, reposition the Urban Exploration collection, and reignite its essence. Drawing inspiration from The North Face's adventurous heritage, we reimagined Urban Exploration for the city's boundless playground.
                            </p>
                            <p>
                                We introduced "Boundless Urban Gear," merging urban functionality with outdoor spirit, positioning this collection firmly within The North Face's narrative. We didn't just reposition; we rebirthed the line, sparking engagement and paving the way for dynamic collaborations.
                            </p>
                        </div>
                        <div className="pt-4 border-t border-gray-700">
                            <p className="text-sm md:text-base font-jost text-gray-400">
                                <strong className="text-white">Services:</strong> REPOSITIONING | REBRANDING
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 3: Image */}
            <section className="w-full relative h-screen">
                <Image
                    src="/entertainment/image.jpg"
                    alt="Entertainment"
                    fill
                    className="object-cover"
                />
            </section>
        </main>
    )
}
