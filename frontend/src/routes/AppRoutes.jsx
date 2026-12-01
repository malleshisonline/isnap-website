import { Route,Routes } from 'react-router-dom'
import Home from '@/pages/Home'
import Services from '@/pages/Services'
import CaseStudie from '@/pages/CaseStudie'
import Contact from '@/pages/Contact'
import { MarketplacesHero, MarketplaceExplorer, MarketplacesCta } from '@/components/layouts/MarketPlaces'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services/:slug" element={<Services />} />
      <Route path="/marketplaces" element={<><MarketplacesHero /><MarketplaceExplorer /><MarketplacesCta /></>} />
      <Route path="/marketplaces/:slug" element={<><MarketplacesHero /><MarketplaceExplorer /><MarketplacesCta /></>} />
      <Route path="/case-studies" element={<CaseStudie />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}


export default AppRoutes
