import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Harbin1900SummerFestival() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-6 md:px-12 py-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-8">HARBIN SUMMER FESTIVAL | HARBIN 1900</h1>
        <div className="max-w-4xl">
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            A cultural festival activation that celebrated Harbin's heritage while creating modern brand connections.
          </p>
          <div className="bg-[#1a1a1a] p-8 rounded-lg mb-8">
            <h2 className="text-2xl font-semibold mb-4">Project Overview</h2>
            <p className="text-gray-400">
              This case study showcases our ability to integrate brands into cultural festivals while respecting local traditions.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
