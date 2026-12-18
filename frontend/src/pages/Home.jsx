import { lazy, Suspense } from 'react'
import Hero from '@/components/layouts/Hero'
import NumbersStrip from '@/components/layouts/NumbersStrip'
import GlobalMarkets from '@/components/layouts/GlobalMarkets'
import Services from '@/components/layouts/Services'
import KeyAccountManagement from '@/components/layouts/KeyAccountManagement'
import SectionDivider from '@/components/layouts/SectionDivider'
import IBoss from '@/components/layouts/IBoss'
import Performance from '@/components/layouts/Performance'


const HowItWorks=lazy(()=>import('@/components/layouts/HowItWorks'))
import { FAQ } from '@/components/layouts/FAQ'
import { CategoryShowcase,PartnershipAndResults ,ContactSection} from '@/components/layouts/HomeSections'


const Home = () => {
  return (
    <div>


      <Hero/>
      <NumbersStrip/>
      <Suspense fallback={<p role="status" className="px-5 py-8 text-center text-muted-foreground">Loading home sections...</p>}>
        <SectionDivider/>
        <GlobalMarkets/>
        <SectionDivider/>
        <Services/>
        <SectionDivider/>
        <KeyAccountManagement/>
        <SectionDivider/>
        <IBoss/>
        <SectionDivider/>
        <Performance/>
        <HowItWorks/>
        <CategoryShowcase/>
        <PartnershipAndResults/>

        <FAQ/>
        <ContactSection/>
      </Suspense>


    </div>
  )
}

export default Home
