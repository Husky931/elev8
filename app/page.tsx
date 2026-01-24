import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import WeEngageSection from '@/components/WeEngageSection'
import VideoSection from '@/components/VideoSection'
import WeDesignSection from '@/components/WeDesignSection'
import CameraSection from '@/components/CameraSection'
import ImageGrid from '@/components/ImageGrid'
import Footer from '@/components/Footer'
import PreFooter from '@/components/PreFooter'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <WeEngageSection />
      <VideoSection videoSrc="/videos/Elev8-SHOWREELCampaign_LR-U2S2vX0x.mp4" />
      <WeDesignSection />
      <VideoSection videoSrc="/videos/Elev8-SHOWREELEvents_LR-nbW15_0u.mp4" />
      <CameraSection />
      <ImageGrid />
      <PreFooter />
      <Footer />
    </main>
  )
}
