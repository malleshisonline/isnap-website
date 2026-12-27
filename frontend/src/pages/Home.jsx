import { useDeferredValue } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '@/components/layouts/Hero'
import NumbersStrip from '@/components/layouts/NumbersStrip'
import TrustedBrands from '@/components/layouts/TrustedBrands'
import MarketplacePartners from '@/components/layouts/MarketplacePartners'
import GlobalMarkets from '@/components/layouts/GlobalMarkets'
import WorldMap from '@/components/layouts/WorldMap'
import Faq from '@/components/layouts/Faq'
import Services from '@/components/layouts/Services'
import KeyAccountManagement from '@/components/layouts/KeyAccountManagement'
import SectionDivider from '@/components/layouts/SectionDivider'
import IBoss from '@/components/layouts/IBoss'
import Performance from '@/components/layouts/Performance'


const Home = () => {
  const { hash } = useLocation()
  // Paint the hero first, then the rest. A #section link needs every section straight away to scroll to it.
  const showRest = useDeferredValue(true, Boolean(hash))

  return (
    <div>


      <Hero/>
      <NumbersStrip/>
      {showRest ? <>
      <SectionDivider/>
      <GlobalMarkets/>
      <SectionDivider/>
      <MarketplacePartners/>
      <SectionDivider/>
      <Services/>
      <SectionDivider/>
      <KeyAccountManagement/>
      <SectionDivider/>
      <IBoss/>
      <SectionDivider/>
      <Performance/>
      <SectionDivider/>
      <TrustedBrands/>
      <SectionDivider/>
      <WorldMap/>
      <SectionDivider/>
      <Faq/>
      </> : <div className="min-h-screen" />}


    </div>
  )
}

export default Home
