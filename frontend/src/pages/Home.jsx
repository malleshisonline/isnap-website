import { useDeferredValue } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '@/components/layouts/Hero'
import NumbersStrip from '@/components/layouts/NumbersStrip'
import TrustedBrands from '@/components/layouts/TrustedBrands'
import GlobalMarkets from '@/components/layouts/GlobalMarkets'
import WorldMap from '@/components/layouts/WorldMap'
import Faq from '@/components/layouts/Faq'
import Services from '@/components/layouts/Services'
import KeyAccountManagement from '@/components/layouts/KeyAccountManagement'
import SectionDivider from '@/components/layouts/SectionDivider'
import IBoss from '@/components/layouts/IBoss'
import Performance from '@/components/layouts/Performance'
import Reveal from '@/components/layouts/Reveal'


const Home = () => {
  const { hash } = useLocation()
  // Paint the hero first, then the rest. A #section link needs every section straight away to scroll to it.
  const showRest = useDeferredValue(true, Boolean(hash))

  return (
    <div>


      <Hero/>
      <TrustedBrands/>
      {showRest ? <>
      <SectionDivider/>
      <Reveal effect="sides"><GlobalMarkets/></Reveal>
      <SectionDivider/>
      <Reveal effect="rise"><Services/></Reveal>
      <SectionDivider/>
      <Reveal effect="nested-sides"><KeyAccountManagement/></Reveal>
      <SectionDivider/>
      <Reveal effect="zoom"><IBoss/></Reveal>
      <SectionDivider/>
      <Reveal effect="sides"><Performance/></Reveal>
      <SectionDivider/>
      <Reveal effect="items"><NumbersStrip/></Reveal>
      <SectionDivider/>
      <Reveal effect="rise"><WorldMap/></Reveal>
      <SectionDivider/>
      <Reveal effect="rise"><Faq/></Reveal>
      </> : <div className="min-h-screen" />}


    </div>
  )
}

export default Home
