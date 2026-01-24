'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'

interface TextBlockProps {
    children: React.ReactNode
}

function TextBlock({ children }: TextBlockProps) {
    const [isHighlighted, setIsHighlighted] = useState(false)
    const blockRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    // Highlight when section is in the center area of viewport
                    if (entry.isIntersecting) {
                        const rect = entry.boundingClientRect
                        const windowHeight = window.innerHeight
                        const elementCenter = rect.top + rect.height / 2
                        const viewportCenter = windowHeight / 2

                        // Check if element center is near viewport center
                        const distanceFromCenter = Math.abs(elementCenter - viewportCenter)
                        const threshold = windowHeight * 0.4 // 40% of viewport height

                        setIsHighlighted(distanceFromCenter < threshold)
                    } else {
                        setIsHighlighted(false)
                    }
                })
            },
            {
                threshold: [0, 0.25, 0.5, 0.75, 1],
                rootMargin: '-20% 0px -20% 0px',
            }
        )

        if (blockRef.current) {
            observer.observe(blockRef.current)
        }

        return () => {
            if (blockRef.current) {
                observer.unobserve(blockRef.current)
            }
        }
    }, [])

    return (
        <div
            ref={blockRef}
            className="relative transition-all duration-700 ease-out box-border"
            style={{
                marginBottom: 'clamp(1.5rem, 4vw, 3rem)',
                opacity: isHighlighted ? 1 : 0.4,
            }}
        >
            {/* Highlight glow effect */}
            <div
                className="absolute pointer-events-none rounded-2xl transition-all duration-700 ease-out"
                style={{
                    inset: '-2rem',
                    opacity: isHighlighted ? 1 : 0,
                    background: 'radial-gradient(circle, rgba(64, 176, 191, 0.2) 0%, rgba(64, 176, 191, 0.05) 50%, transparent 100%)',
                    filter: 'blur(2.5rem)',
                }}
            />

            {/* Content with text glow when highlighted */}
            <div
                className="relative z-10"
                style={{
                    textShadow: isHighlighted
                        ? '0 0 30px rgba(64, 176, 191, 0.5), 0 0 60px rgba(64, 176, 191, 0.3)'
                        : 'none',
                    transition: 'text-shadow 0.7s ease-out',
                }}
            >
                {children}
            </div>
        </div>
    )
}

export default function Entertainment() {
    const [isMuted, setIsMuted] = useState(true)
    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = isMuted
        }
    }, [isMuted])

    return (
        <main className="min-h-screen bg-black text-white overflow-x-hidden">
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

            {/* Section 2: Face image and text - same height */}
            <section className="w-full flex flex-col lg:flex-row h-screen">
                {/* Face image - left on desktop, top on mobile */}
                <div className="w-full lg:w-1/2 relative h-1/2 lg:h-full">
                    <Image
                        src="/entertainment/face.jpg"
                        alt="Face"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Text content - right on desktop, bottom on mobile */}
                <div
                    className="w-full lg:w-1/2 h-1/2 lg:h-full flex items-center justify-center overflow-hidden box-border"
                    style={{
                        padding: 'clamp(1rem, 3vw, 3rem)',
                    }}
                >
                    <div
                        className="w-full h-full overflow-y-auto overflow-x-hidden flex flex-col justify-evenly"
                        style={{
                            maxWidth: '64rem',
                            boxSizing: 'border-box',
                        }}
                    >
                        {/* Title Section */}
                        <TextBlock>
                            <h1
                                className="font-bold font-fjalla leading-tight text-elev8-cyan tracking-tight break-words"
                                style={{
                                    fontSize: 'clamp(1.5rem, 4vw, 4.5rem)',
                                    marginBottom: '0.5rem',
                                    lineHeight: '1.1',
                                }}
                            >
                                THE NORTH FACE
                            </h1>
                            <h2
                                className="font-bold font-fjalla leading-tight text-white break-words"
                                style={{
                                    fontSize: 'clamp(1.25rem, 3.5vw, 4rem)',
                                    marginBottom: 'clamp(1rem, 2vw, 2rem)',
                                    lineHeight: '1.1',
                                }}
                            >
                                URBAN EXPLORATION
                            </h2>
                        </TextBlock>

                        {/* First Paragraph Section */}
                        <TextBlock>
                            <p
                                className="font-jost leading-relaxed text-gray-200 font-light break-words"
                                style={{
                                    fontSize: 'clamp(0.875rem, 2vw, 1.75rem)',
                                    lineHeight: '1.5',
                                }}
                            >
                                We embarked on a mission to redefine, reposition the Urban Exploration collection, and reignite its essence. Drawing inspiration from The North Face's adventurous heritage, we reimagined Urban Exploration for the city's boundless playground.
                            </p>
                        </TextBlock>

                        {/* Second Paragraph Section */}
                        <TextBlock>
                            <p
                                className="font-jost leading-relaxed text-gray-200 font-light break-words"
                                style={{
                                    fontSize: 'clamp(0.875rem, 2vw, 1.75rem)',
                                    lineHeight: '1.5',
                                }}
                            >
                                We introduced "Boundless Urban Gear," merging urban functionality with outdoor spirit, positioning this collection firmly within The North Face's narrative. We didn't just reposition; we rebirthed the line, sparking engagement and paving the way for dynamic collaborations.
                            </p>
                        </TextBlock>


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
