import { useEffect } from 'react'

// Sets the tab title and meta description.
export const useBlogPage = (title, description) => {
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
}
