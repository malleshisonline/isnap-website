import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const CLOSE_DELAY_MS = 180

// Hover/click menu on desktop (full-width panel under the header), accordion inside the mobile menu.
// children: a function that receives `close` and returns the panel content.
const NavDropdown = ({ title, children, mobile = false, onNavigate }) => {
    const [open, setOpen] = useState(false)
    const id = useId()
    const timer = useRef(null)
    const reduced = useReducedMotion()
    const close = () => {
        setOpen(false)
        onNavigate?.()
    }

    useEffect(() => () => clearTimeout(timer.current), [])

    // The short delay keeps the panel open while the pointer crosses other header links.
    const hover = (next) => (event) => {
        if (mobile || event.pointerType !== 'mouse') return
        clearTimeout(timer.current)
        if (next) setOpen(true)
        else timer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS)
    }

    return (
        <div
            className={mobile ? 'border-b border-border' : undefined}
            onPointerEnter={hover(true)}
            onPointerLeave={hover(false)}
            onBlur={(event) => { if (!mobile && !event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
            onKeyDown={(event) => { if (event.key === 'Escape') { setOpen(false); event.stopPropagation() } }}
        >
            <button
                type="button"
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setOpen((value) => !value)}
                className={
                    mobile
                        ? 'flex w-full items-center justify-between py-4 text-left text-base'
                        : 'h-20 text-foreground/70 transition-colors hover:text-foreground aria-expanded:text-foreground'
                }
            >
                {title}
                {mobile && <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id={id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.15 }}
                        className={mobile ? 'pb-4' : 'absolute inset-x-0 top-full border-y border-border bg-white shadow-[0_24px_40px_-32px_rgba(11,11,11,0.35)]'}
                    >
                        {children(close)}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default NavDropdown
