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
  return (
    <div>


      <Hero/>
      <NumbersStrip/>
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


    </div>
  )
}

export default Home
