'use client'

import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-black text-white text-center">
      <div className="py-6 px-60 border-t-2 border-b-2 border-white inline-block mb-[100px] font-fjalla text-xl font-bold">
        CONNECT. ENGAGE. CONVERT. GROW.
      </div>

      <div className="flex flex-col items-center mb-12">
        <p className="text-white text-lg mb-8 font-jost max-w-4xl px-4">
          DELIVER CONVINCING EXPERIENCES THAT RESONATE WITH YOUR AUDIENCE
        </p>

        <div className="flex justify-center gap-8 mb-12 flex-wrap">
          <div className="text-center">
            <div className="w-[90px] h-[90px] mx-auto mb-5 flex items-center justify-center">
              <Image 
                src="/assets/icon11-B2FXVvMG.png" 
                alt="Strategy" 
                width={90} 
                height={90}
                className="w-[90px] mb-5"
              />
            </div>
            <h3 className="font-fjalla text-xl mb-2">STRATEGY</h3>
          </div>

          <div className="text-center">
            <div className="w-[88px] h-[88px] mx-auto mb-5 flex items-center justify-center">
              <Image 
                src="/assets/icon22-BbgZDIIy.png" 
                alt="Creative" 
                width={88} 
                height={88}
                className="w-[88px] mb-5"
              />
            </div>
            <h3 className="font-fjalla text-xl mb-2">CREATIVE</h3>
          </div>

          <div className="text-center">
            <div className="w-[95px] h-[95px] mx-auto mb-5 flex items-center justify-center">
              <Image 
                src="/assets/icon33-C2DjfWiZ.png" 
                alt="Production" 
                width={95} 
                height={95}
                className="w-[95px] mb-5"
              />
            </div>
            <h3 className="font-fjalla text-xl mb-2">PRODUCTION</h3>
          </div>
        </div>

        <p className="text-white text-xl mb-12 font-jost">
          THE NEXT BIG IDEA STARTS WITH A CONVERSATION, LET&apos;S TALK.
        </p>
      </div>

      <div className="flex justify-center gap-8 mb-8 flex-wrap px-4">
        <div className="flex items-center bg-[#232323] p-10 px-16 w-[520px] rounded text-left">
          <div className="w-9 mr-4">
            <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <div>
            <h3 className="font-fjalla m-0 text-xl">Phone</h3>
            <p className="font-jost m-0 mt-1 text-base">
              <a href="tel:+8615121069714" className="text-white no-underline hover:underline">
                +86 15121069714
              </a>
            </p>
          </div>
        </div>

        <div className="flex items-center bg-[#232323] p-10 px-16 w-[520px] rounded text-left">
          <div className="w-9 mr-4">
            <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h3 className="font-fjalla m-0 text-xl">Email</h3>
            <p className="font-jost m-0 mt-1 text-base">
              <a href="mailto:connect@elev8.com.cn" className="text-white no-underline hover:underline">
                Connect@elev8.com.cn
              </a>
            </p>
          </div>
        </div>

        <div className="flex items-center bg-[#232323] p-10 px-16 w-[520px] rounded text-left">
          <div className="w-9 mr-4">
            <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h3 className="font-fjalla m-0 text-xl">Address</h3>
            <p className="font-jost m-0 mt-1 text-base">
              Shanghai office: 499 Jianguo West Road, building, room 703
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#232323] p-10 mt-12 font-raleway text-xl text-center">
        All rights reserved.
      </div>
    </footer>
  )
}
