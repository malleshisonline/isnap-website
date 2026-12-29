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
import { useBlogPage } from '@/lib/use-blog-page'


const Home = () => {
  useBlogPage(
    'iSnap · Global eCommerce growth platform',
    'iSnap helps brands and manufacturers launch, manage and grow on marketplaces, quick commerce and their own brand store, in India and worldwide.',
  )

  return (
    <main>
      <Hero/>
      <TrustedBrands/>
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
    </main>
  )
}

export default Home
