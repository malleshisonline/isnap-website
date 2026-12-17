import { lazy, Suspense } from 'react'
import Hero from '@/components/layouts/Hero'
import GlobalMarkets from '@/components/layouts/GlobalMarkets'
import Services from '@/components/layouts/Services'
import KeyAccountManagement from '@/components/layouts/KeyAccountManagement'
import SectionDivider from '@/components/layouts/SectionDivider'


const ZoomReveal=lazy(()=>import('@/components/layouts/ZoomReveal'))
const HowItWorks=lazy(()=>import('@/components/layouts/HowItWorks'))
const IBossBanner=lazy(()=>import('@/components/layouts/IBossBanner'))
import { FAQ } from '@/components/layouts/FAQ'
import { CategoryShowcase,PerformanceRibbon,PartnershipAndResults ,ContactSection} from '@/components/layouts/HomeSections'


const Home = () => {
  return (
    <div>


      <Hero/>
      <Suspense fallback={<p role="status" className="px-5 py-8 text-center text-muted-foreground">Loading home sections...</p>}>
        <SectionDivider/>
        <GlobalMarkets/>
        <SectionDivider/>
        <Services/>
        <SectionDivider/>
        <KeyAccountManagement/>
        <ZoomReveal/>

        <IBossBanner/>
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
