'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'

interface CaseStudy {
  id: string
  title: string
  description: string
  video: string
  images: string[]
}

interface CaseStudySectionProps {
  caseStudy: CaseStudy
  reverse?: boolean
}

export default function CaseStudySection({ caseStudy, reverse = false }: CaseStudySectionProps) {
  const [isMuted, setIsMuted] = useState(true)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted
    }
  }, [isMuted])

  const openModal = (index: number) => {
    setSelectedImage(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null && caseStudy.images.length > 0) {
      setSelectedImage((selectedImage + 1) % caseStudy.images.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null && caseStudy.images.length > 0) {
      setSelectedImage((selectedImage - 1 + caseStudy.images.length) % caseStudy.images.length)
    }
  }

  return (
    <>
      <section className={`w-full min-h-screen flex ${reverse ? 'flex-row-reverse' : 'flex-row'} flex-wrap lg:flex-nowrap`}>
        {/* Video Section */}
        <div className="w-full lg:w-1/2 relative h-screen overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            loop
            playsInline
            muted={isMuted}
            className="w-full h-full object-cover"
          >
            <source src={caseStudy.video} type="video/mp4" />
          </video>
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="absolute bottom-5 right-5 bg-black/50 text-white border-none p-2.5 rounded-full cursor-pointer text-xl flex items-center justify-center hover:bg-black/70 transition-colors z-20"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
        </div>

        {/* Content Section */}
        <div className="w-full lg:w-1/2 bg-[#1a1a1a] flex items-center justify-center p-10 lg:p-20">
          <div className="max-w-2xl text-white">
            <h2 className="text-4xl md:text-5xl font-bold font-fjalla mb-6 text-elev8-cyan">
              {caseStudy.title}
            </h2>
            <p className="text-base md:text-lg font-jost leading-relaxed mb-8 text-gray-300">
              {caseStudy.description}
            </p>
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      {caseStudy.images.length > 0 && (
        <section className="w-full bg-[#232323] py-20">
          <div className="max-w-7xl mx-auto px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {caseStudy.images.map((src, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden group cursor-pointer aspect-video"
                  onClick={() => openModal(index)}
                >
                  <Image
                    src={src}
                    alt={`${caseStudy.title} image ${index + 1}`}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50">
                    <div className="bg-black/50 border-2 border-white p-3 rounded-full cursor-pointer">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Image Modal */}
      {selectedImage !== null && caseStudy.images.length > 0 && (
        <div 
          className="fixed top-0 left-0 w-full h-full bg-black/95 flex justify-center items-center z-[1000]"
          onClick={closeModal}
        >
          <div className="relative flex items-center max-w-[90vw] max-h-[90vh]">
            <Image
              src={caseStudy.images[selectedImage]}
              alt={`${caseStudy.title} image ${selectedImage + 1}`}
              width={1920}
              height={1080}
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={closeModal}
              className="absolute top-10 right-10 bg-transparent border-2 border-white p-3 cursor-pointer rounded-full text-white hover:bg-white/10 transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
            {caseStudy.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    prevImage()
                  }}
                  className="absolute left-8 bg-transparent border-2 border-white p-2.5 cursor-pointer rounded-full text-white hover:bg-white/10 transition-colors"
                  aria-label="Previous"
                >
                  ←
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    nextImage()
                  }}
                  className="absolute right-8 bg-transparent border-2 border-white p-2.5 cursor-pointer rounded-full text-white hover:bg-white/10 transition-colors"
                  aria-label="Next"
                >
                  →
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
