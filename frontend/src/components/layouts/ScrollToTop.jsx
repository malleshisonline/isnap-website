import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Opens every page at the top. Links to a section (#hash) are scrolled by the Navbar.
const ScrollToTop = () => {
    const { pathname, hash, key } = useLocation()

    useEffect(() => {
        window.history.scrollRestoration = 'manual'
    }, [])

    useLayoutEffect(() => {
        if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
    }, [pathname, hash, key])

    return null
}

export default ScrollToTop
