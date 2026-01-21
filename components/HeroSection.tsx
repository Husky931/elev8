'use client'

import { useState, useRef, useEffect } from 'react'

export default function HeroSection() {
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted
    }
  }, [isMuted])

  return (
    <section className="relative w-full h-screen flex justify-center items-center overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
        muted={isMuted}
      >
        <source src="/videos/LOOP2_1-BIw2Buy2.mp4" type="video/mp4" />
      </video>
      
      <div className="absolute inset-0 flex flex-col justify-center items-center z-10">
        <h1 className="text-white text-7xl md:text-9xl font-bold font-fjalla tracking-wider">
          ELEV<span className="text-elev8-cyan">8</span>
        </h1>
        <p className="text-white text-xl md:text-3xl mt-6 font-jost tracking-wide">
          CREATIVE PRODUCTION
        </p>
      </div>

      <button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-5 right-5 bg-black/50 text-white border-none p-2.5 rounded-full cursor-pointer text-xl flex items-center justify-center hover:bg-black/70 transition-colors z-20"
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? '🔇' : '🔊'}
      </button>
    </section>
  )
}
