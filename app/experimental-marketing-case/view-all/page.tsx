import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ViewAllExperimental() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-6 md:px-12 py-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-8">All Experimental Marketing Cases</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-12">
          Browse our complete portfolio of experimental marketing campaigns and innovative brand activations.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            'WALKING WILD | MIZONE',
            'PINNACLE ANNUAL MEETING | THE NORTH FACE',
            'AB-INBEV | BUDWEISER',
            'SPARTAN KIDS | APTAMIL',
            'HARBIN SUMMER FESTIVAL | HARBIN 1900',
            'Additional Case Study 1',
            'Additional Case Study 2',
            'Additional Case Study 3'
          ].map((title, index) => (
            <div key={index} className="bg-[#1a1a1a] p-6 rounded-lg hover:bg-[#222] transition-colors">
              <h2 className="text-xl font-semibold mb-4">{title}</h2>
              <p className="text-gray-400 text-sm">Case study coming soon...</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  )
}
