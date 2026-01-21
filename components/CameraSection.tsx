'use client'

import Image from 'next/image'

export default function CameraSection() {
  return (
    <section className="relative w-full h-[600px] flex justify-center items-center flex-col text-center">
      <div className="absolute top-0 w-full h-[85px] bg-black z-[2] opacity-50"></div>
      <div className="absolute bottom-0 w-full h-[85px] bg-black z-[2] opacity-50"></div>
      
      <div className="absolute top-5 text-white px-5 py-2.5 rounded font-raleway text-xl font-bold z-[3]">
        PARTNERS IN TRUST, BONDED BY CARE
      </div>
      
      <div 
        className="w-full h-full relative bg-cover bg-center flex justify-center items-center"
        style={{
          backgroundImage: 'url(/assets/camera-back-center-1950x1093-NThF-i0-.jpg)'
        }}
      >
        <div className="absolute w-full h-full bg-black/40 top-0 left-0"></div>
        <div className="max-w-[450px] max-h-[450px] relative z-[3]">
          <Image
            src="/assets/logo-Bo3Eh-NI.png"
            alt="ELEV8 Logo"
            width={450}
            height={450}
            className="w-full h-auto"
          />
        </div>
      </div>
      
      <div className="absolute bottom-5 text-white px-5 py-2.5 rounded font-jost text-lg z-[3]">
        CRAFTING CREATIVE EXCELLENCE TOGETHER
      </div>
    </section>
  )
}
