import { useEffect } from 'react'
import { useNavigationType } from 'react-router-dom'

// Sets the tab title and meta description, and starts the page at the top (except on browser back/forward).
export const useBlogPage = (title, description) => {
    const navigationType = useNavigationType()

    useEffect(() => {
        const meta = document.querySelector('meta[name="description"]')
        const previousTitle = document.title
        const previousDescription = meta?.content
        document.title = title
        if (meta) meta.content = description
        return () => {
            document.title = previousTitle
            if (meta) meta.content = previousDescription
        }
    }, [title, description])

    useEffect(() => {
        if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
    }, [title, navigationType])
}
