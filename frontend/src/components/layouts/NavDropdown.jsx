import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

// Hover/click menu on desktop, accordion inside the mobile menu.
// items: { name, to, description?, icon? }. aside: optional panel beside the list (desktop only).
const NavDropdown = ({ title, items, mobile = false, onNavigate, aside, panelClassName = 'w-72' }) => {
    const [open, setOpen] = useState(false)
    const id = useId()
    const reduced = useReducedMotion()
    const close = () => {
        setOpen(false)
        onNavigate?.()
    }

    return (
        <div
            className={mobile ? 'border-b border-border' : 'relative'}
            onMouseEnter={() => { if (!mobile) setOpen(true) }}
            onMouseLeave={() => { if (!mobile) setOpen(false) }}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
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
                        : 'py-2 text-foreground/70 transition-colors hover:text-foreground aria-expanded:text-foreground'
                }
            >
                {title}
                {mobile && <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id={id}
                        initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduced ? 0 : 6 }}
                        transition={{ duration: reduced ? 0 : 0.18 }}
                        className={mobile ? 'pb-3' : `absolute left-0 top-full z-50 pt-3 ${panelClassName}`}
                    >
                        <div className={mobile ? '' : `grid gap-5 rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-xl ${aside ? 'grid-cols-[1.35fr_1fr]' : ''}`}>
                            <ul className="space-y-1">
                                {items.map(({ name, to, description, icon: Icon }) => (
                                    <li key={name}>
                                        <Link
                                            to={to}
                                            onClick={close}
                                            className="flex items-start gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-[#f1f9e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                                        >
                                            {Icon && (
                                                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg bg-lime/25 text-[#0b0b0b]">
                                                    <Icon className="size-4" />
                                                </span>
                                            )}
                                            <span className={Icon ? 'pt-1.5' : ''}>
                                                <span className="block font-semibold text-foreground">{name}</span>
                                                {description && <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">{description}</span>}
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            {aside && !mobile && aside(close)}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default NavDropdown
