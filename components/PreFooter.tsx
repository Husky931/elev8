'use client'

import Image from 'next/image'

export default function PreFooter() {
    return (
        <section
            id="vision"
            className="text-white text-center relative bg-cover bg-center h-[900px]"
            style={{
                backgroundImage: 'url(/assets/backimg-CiHtMVGF.jpg)'
            }}
        >
            <div className="absolute w-full h-full bg-black/60 top-0 left-0"></div>
            <div className="relative z-10 py-6 px-60 border-t-2 border-b-2 border-white inline-block mb-[100px] font-fjalla text-xl font-bold">
                CONNECT. ENGAGE. CONVERT. GROW.
            </div>
            <div className="relative z-10 flex flex-col items-center mb-12">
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

        </section>
    )
}
