import { lazy, Suspense } from 'react'
import Hero from '@/components/layouts/Hero'
import GlobalMarkets from '@/components/layouts/GlobalMarkets'
import Services from '@/components/layouts/Services'


const ZoomReveal=lazy(()=>import('@/components/layouts/ZoomReveal'))
const HowItWorks=lazy(()=>import('@/components/layouts/HowItWorks'))
const IBossBanner=lazy(()=>import('@/components/layouts/IBossBanner'))
import { FAQ } from '@/components/layouts/FAQ'
import { AccountManager,CategoryShowcase,PerformanceRibbon,PartnershipAndResults ,ContactSection} from '@/components/layouts/HomeSections'


const Home = () => {
  return (
    <div>


      <Hero/>
      <Suspense fallback={<p role="status" className="px-5 py-8 text-center text-muted-foreground">Loading home sections...</p>}>
        <GlobalMarkets/>
        <Services/>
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
