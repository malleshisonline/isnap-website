import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { collectHead, DEFAULT_IMAGE, SITE_URL } from '@/lib/page-head'

const setTag = (selector, attribute, value) => document.querySelector(selector)?.setAttribute(attribute, value)

/*
 * Title, description and sharing details of a page. Pre-built pages already have them in their HTML;
 * the effect updates them when the visitor moves to another page.
 * options: image, type ('service' | 'article'), name, noindex
 */
export const useBlogPage = (title, description, { image = DEFAULT_IMAGE, type, name, noindex = false } = {}) => {
    const { pathname } = useLocation()
    collectHead({ title, description, image, type, name, noindex })

    useEffect(() => {
        const url = SITE_URL + (pathname === '/' ? '/' : pathname.replace(/\/+$/, ''))
        document.title = title
        setTag('meta[name="description"]', 'content', description)
        setTag('meta[name="robots"]', 'content', noindex ? 'noindex' : 'index, follow')
        setTag('link[rel="canonical"]', 'href', url)
        setTag('meta[property="og:url"]', 'content', url)
        setTag('meta[property="og:title"]', 'content', title)
        setTag('meta[property="og:description"]', 'content', description)
        setTag('meta[property="og:image"]', 'content', image.startsWith('/') ? SITE_URL + image : image)
    }, [title, description, image, noindex, pathname])
}
