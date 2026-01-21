'use client'

export default function WeEngageSection() {
  return (
    <section 
      className="w-full h-[90vh] bg-cover bg-center bg-no-repeat flex items-center justify-start pl-[6%]"
      style={{
        backgroundImage: 'url(/assets/backgroung-website-ent2-1920x1080-C-VBy25j.jpg)'
      }}
    >
      <div className="text-white max-w-[500px] text-left animate-fadeInUp">
        <h1 className="text-[33px] font-bold leading-tight font-jost mb-5">
          WE ENGAGE
        </h1>
        <h3 className="text-[21px] font-bold my-5 font-raleway leading-snug">
          TOGETHER WE CRAFT STORIES THAT RESONATE TO THE NEXT-GEN GLOBAL GENERATION
        </h3>
        <p className="text-base font-normal mb-5 font-jost">
          Strategy | Branding | Content | Digital
        </p>
        <button className="bg-transparent text-base font-semibold py-4 px-8 border-2 border-solid border-elev8-cyan text-elev8-cyan rounded-full cursor-pointer transition-all duration-300 hover:border-elev8-cyan-light hover:text-elev8-cyan-light">
          Cases Highlights
        </button>
      </div>
    </section>
  )
}
