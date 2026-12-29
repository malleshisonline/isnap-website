import { useEffect, useRef, useState } from 'react'

/*
 * Plays a section's entrance once, when it scrolls into view. The effects are in index.css ("Section reveal")
 * and move the section's inner blocks, never the section itself, so #section links still land correctly.
 * effect: rise | sides | nested-sides | zoom | items
 */
const Reveal = ({ effect = 'rise', children }) => {
    const ref = useRef(null)
    const [shown, setShown] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return
            setShown(true)
            observer.disconnect()
        }, { rootMargin: '0px 0px -15% 0px' })
        observer.observe(ref.current)
        return () => observer.disconnect()
    }, [])

    return <div ref={ref} data-reveal={effect} data-shown={shown}>{children}</div>
}

export default Reveal
