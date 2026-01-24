import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function BudweiserAbInbev() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-6 md:px-12 py-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-8">AB-INBEV | BUDWEISER</h1>
        <div className="max-w-4xl">
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            An innovative brand activation campaign for AB-InBev's Budweiser brand, creating memorable consumer experiences.
          </p>
          <div className="bg-[#1a1a1a] p-8 rounded-lg mb-8">
            <h2 className="text-2xl font-semibold mb-4">Project Overview</h2>
            <p className="text-gray-400">
              This case study highlights our ability to execute large-scale brand activations for global beverage brands.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
