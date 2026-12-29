import { lazy, Suspense } from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from '@/pages/Home'
import ChatWidget from '@/components/layouts/ChatWidget'
import ScrollToTop from '@/components/layouts/ScrollToTop'
import Navbar from '@/components/layouts/Navbar'
import Footer from '@/components/layouts/Footer'

// Home stays in the main bundle: header links scroll to its sections right after navigation.
const About = lazy(() => import('@/pages/About'))
const Blog = lazy(() => import('@/pages/Blog'))
const BlogPost = lazy(() => import('@/pages/BlogPost'))
const Categories = lazy(() => import('@/pages/Categories'))
const Contact = lazy(() => import('@/pages/Contact'))
const HowWeWork = lazy(() => import('@/pages/HowWeWork'))
const MarketplacesPage = lazy(() => import('@/pages/Marketplaces'))
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'))
const ServicePage = lazy(() => import('@/pages/ServicePage'))
const PageNotFound = lazy(() => import('@/pages/PageNotFound'))
const ComingSoonPage = lazy(() => import('@/pages/ComingSoonPage'))

const AppRoutes = () => {
  return (
    <>
    <ScrollToTop/>
    <Navbar/>
    <Suspense fallback={<div className="min-h-screen" />}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/marketplaces" element={<MarketplacesPage />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/case-studies" element={<ComingSoonPage />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/services/:slug" element={<ServicePage />} />
      <Route path="/services/:slug/:market/:model" element={<ServicePage />} />
      <Route path="/about" element={<About />} />
      <Route path="/careers" element={<ComingSoonPage />} />
      <Route path="/how-we-work" element={<HowWeWork />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/news" element={<ComingSoonPage />} />

      <Route path='*' element={<PageNotFound/>}/>
    </Routes>
    </Suspense>
    <ChatWidget/>
    <Footer/>
    </>
  )
}


export default AppRoutes
