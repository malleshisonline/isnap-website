import { lazy, Suspense } from 'react'
import Hero from '@/components/layouts/Hero'


const Marquee =lazy(()=>import('@/components/layouts/Marquee'))
const ZoomReveal=lazy(()=>import('@/components/layouts/ZoomReveal'))
const HowItWorks=lazy(()=>import('@/components/layouts/HowItWorks'))
const IBossBanner=lazy(()=>import('@/components/layouts/IBossBanner'))
import { FAQ } from '@/components/layouts/FAQ'
import { GlobalReach,ServicesShowcase,AccountManager,CategoryShowcase,PerformanceRibbon,PartnershipAndResults ,ContactSection} from '@/components/layouts/HomeSections'


const Home = () => {
  return (
    <div>


      <Hero/>
      <Suspense fallback={<p role="status" className="px-5 py-8 text-center text-muted-foreground">Loading home sections...</p>}>
        <Marquee/>
        <GlobalReach/>
        <ServicesShowcase/>
        <ZoomReveal/>

        <IBossBanner/>
        <AccountManager/>
        <HowItWorks/>
        <CategoryShowcase/>
        <PerformanceRibbon/>
        <PartnershipAndResults/>

        <FAQ/>
        <ContactSection/>
      </Suspense>


    </div>
  )
}

export default Home
