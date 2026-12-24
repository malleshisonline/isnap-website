import { Route,Routes } from 'react-router-dom'
import Home from '@/pages/Home'
import Blog from '@/pages/Blog'
import BlogPost from '@/pages/BlogPost'
import Contact from '@/pages/Contact'
import SolutionPage from '@/pages/SolutionPage'
import MarketplacesPage from '@/pages/Marketplaces'
import PageNotFound from '@/pages/PageNotFound'
import ComingSoonPage from '@/pages/ComingSoonPage'
import ChatWidget from '@/components/layouts/ChatWidget'
import Navbar from '@/components/layouts/Navbar'
import Footer from '@/components/layouts/Footer'



const AppRoutes = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/solutions/:slug" element={<SolutionPage />} />
      <Route path="/marketplaces" element={<MarketplacesPage />} />
      <Route path="/case-studies" element={<ComingSoonPage />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/services/:slug" element={<ComingSoonPage />} />
      <Route path="/about" element={<ComingSoonPage />} />
      <Route path="/careers" element={<ComingSoonPage />} />
      <Route path="/how-we-work" element={<ComingSoonPage />} />
      <Route path="/news" element={<ComingSoonPage />} />

      <Route path='*' element={<PageNotFound/>}/>
    </Routes>
    <ChatWidget/>
    <Footer/>
    </>
  )
}


export default AppRoutes
