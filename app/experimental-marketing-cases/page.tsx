import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function experientialMarketingCases() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-6 md:px-12 py-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-8">experiential Marketing Cases</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-12">
          Discover our innovative experiential marketing campaigns that push creative boundaries.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">WALKING WILD | MIZONE</h2>
            <p className="text-gray-400 mb-4">An experiential outdoor adventure campaign...</p>
            <a href="/experiential-marketing-case/mizone-walking-wild" className="text-white underline hover:text-gray-300">
              View Case Study →
            </a>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">PINNACLE ANNUAL MEETING | THE NORTH FACE</h2>
            <p className="text-gray-400 mb-4">A premium corporate event experience...</p>
            <a href="/experiential-marketing-case/the-north-face-pinnacle-annual-meeting" className="text-white underline hover:text-gray-300">
              View Case Study →
            </a>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">AB-INBEV | BUDWEISER</h2>
            <p className="text-gray-400 mb-4">An innovative brand activation campaign...</p>
            <a href="/experiential-marketing-case/budweiser-ab-inbev" className="text-white underline hover:text-gray-300">
              View Case Study →
            </a>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">SPARTAN KIDS | APTAMIL</h2>
            <p className="text-gray-400 mb-4">A family-focused experiential campaign...</p>
            <a href="/experiential-marketing-case/aptamil-spartan-kids" className="text-white underline hover:text-gray-300">
              View Case Study →
            </a>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">HARBIN SUMMER FESTIVAL | HARBIN 1900</h2>
            <p className="text-gray-400 mb-4">A cultural festival activation...</p>
            <a href="/experiential-marketing-case/harbin-1900-summer-festival" className="text-white underline hover:text-gray-300">
              View Case Study →
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
