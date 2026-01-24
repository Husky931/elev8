import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function AptamilSpartanKids() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-6 md:px-12 py-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-8">SPARTAN KIDS | APTAMIL</h1>
        <div className="max-w-4xl">
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            A family-focused experiential campaign that engaged parents and children through interactive brand experiences.
          </p>
          <div className="bg-[#1a1a1a] p-8 rounded-lg mb-8">
            <h2 className="text-2xl font-semibold mb-4">Project Overview</h2>
            <p className="text-gray-400">
              This case study demonstrates our expertise in creating family-friendly brand activations that resonate with both parents and children.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
