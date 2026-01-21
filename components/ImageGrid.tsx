'use client'

import { useState } from 'react'
import Image from 'next/image'

const galleryImages = [
  '/assets/diesel-7-786x442-DuYqQ2N6.jpg',
  '/assets/tnf-sz-2-786x442-BknjMWXh.jpg',
  '/assets/bub-event-4-786x442-BxsNOUFh.jpg',
  '/assets/tnf-show-7-786x442-CqWQUIWQ.jpg',
  '/assets/tnf-show-3-1920x1080-BwlsW3b0.jpg',
  '/assets/tnf-show-6-1920x1080-DGtaCC3j.jpg',
  '/assets/tnf-ikea6-786x442-CUORq7lP.jpg',
  '/assets/diesel6-1920x1080-Cq7sXzQc.jpg',
  '/assets/tnf-summit-786x442-CvvKXbXF.jpg',
]

export default function ImageGrid() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const openModal = (index: number) => {
    setSelectedImage(index)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)
    }
  }

  return (
    <>
      <section className="flex justify-center items-center min-h-screen bg-[#232323] p-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 w-full max-w-7xl">
          {galleryImages.map((src, index) => (
            <div
              key={index}
              className="relative overflow-hidden group cursor-pointer"
              onClick={() => openModal(index)}
            >
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                width={800}
                height={600}
                className="w-full h-auto block transition-transform duration-300 group-hover:scale-105"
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
      </section>

      {selectedImage !== null && (
        <div 
          className="fixed top-0 left-0 w-full h-full bg-black/95 flex justify-center items-center z-[1000]"
          onClick={closeModal}
        >
          <div className="relative flex items-center max-w-[90vw] max-h-[90vh]">
            <Image
              src={galleryImages[selectedImage]}
              alt={`Gallery image ${selectedImage + 1}`}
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
          </div>
        </div>
      )}
    </>
  )
}
