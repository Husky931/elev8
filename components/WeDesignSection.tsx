'use client'

export default function WeDesignSection() {
  return (
    <section 
      className="relative bg-cover bg-center h-screen flex items-center justify-center text-right text-white p-[50px_6%_50px_50px]"
      style={{
        backgroundImage: 'url(/assets/background-experience-1920x1080-CaFnGPJv.jpg)'
      }}
    >
      <div className="ml-auto text-right max-w-[600px]">
        <div className="mb-6">
          <h1 className="text-4xl md:text-5xl font-bold font-jost mb-2">WE DESIGN</h1>
          <h1 className="text-4xl md:text-5xl font-bold font-jost mb-2">WE IMMERSE</h1>
          <h1 className="text-4xl md:text-5xl font-bold font-jost mb-6">WE INSPIRE</h1>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-5 font-jost">
          BRINGING YOUR BRAND TO LIFE THROUGH CONNECTED EXPERIENCES
        </h2>
        <p className="text-base md:text-lg font-normal mb-5 font-jost">
          Experiential | Interactive | Pop-up | Performance
        </p>
        <button className="bg-transparent text-base font-semibold py-4 px-8 border-2 border-solid border-elev8-cyan text-elev8-cyan rounded-full cursor-pointer transition-all duration-300 hover:border-elev8-cyan-light hover:text-elev8-cyan-light">
          Cases Highlights
        </button>
      </div>
    </section>
  )
}
