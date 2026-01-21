'use client'

import { useState, useRef, useEffect } from 'react'

interface VideoSectionProps {
  videoSrc: string
  autoPlay?: boolean
}

export default function VideoSection({ videoSrc, autoPlay = true }: VideoSectionProps) {
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted
    }
  }, [isMuted])

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <video
        ref={videoRef}
        autoPlay={autoPlay}
        loop
        playsInline
        muted={isMuted}
        className="w-full h-full object-cover pointer-events-none"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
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
