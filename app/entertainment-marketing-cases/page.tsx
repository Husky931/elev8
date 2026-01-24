import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ExperientialMarketingCases() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-6 md:px-12 py-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-8">Experiential Marketing Cases</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-12">
          Explore our portfolio of immersive brand experiences and experiential marketing campaigns.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">URBAN EXPLORATION | THE NORTH FACE</h2>
            <p className="text-gray-400 mb-4">An immersive urban exploration experience...</p>
            <a href="/experiential-marketing-case/the-north-face-urban-exploration" className="text-white underline hover:text-gray-300">
              View Case Study →
            </a>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">BEYOND BRAVE | DIESEL</h2>
            <p className="text-gray-400 mb-4">A bold experiential campaign...</p>
            <a href="/experiential-marketing-case/diesel-beyond-brave" className="text-white underline hover:text-gray-300">
              View Case Study →
            </a>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">FIND YOUR ISLAND | CORONA</h2>
            <p className="text-gray-400 mb-4">An island-themed brand experience...</p>
            <a href="/experiential-marketing-case/corona-find-your-island" className="text-white underline hover:text-gray-300">
              View Case Study →
            </a>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">MOON FESTIVAL | BUDWEISER</h2>
            <p className="text-gray-400 mb-4">A cultural celebration experience...</p>
            <a href="/experiential-marketing-case/budweiser-find-moon-festival" className="text-white underline hover:text-gray-300">
              View Case Study →
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
