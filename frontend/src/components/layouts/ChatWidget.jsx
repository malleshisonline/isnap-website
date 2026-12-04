import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageCircle, Phone, X, ArrowUpRight, Clock } from 'lucide-react'

/* ---- EDIT THESE ---- */
const PHONE_DISPLAY = '+91 00000 00000'     // shown to visitors
const PHONE_DIGITS = '910000000000'          // country code + number, digits only
const WA_MESSAGE = 'Hi iSnap, I want to sell my products online.'
const LIVE = false                           // set true once the real number is in
/* -------------------- */

const ease = [0.22, 1, 0.36, 1]

const Option = ({ icon: Icon, title, sub, href, delay, tone }) => {
    const base = 'group relative flex items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300'
    const body = (
        <>
            <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${tone}`}>
                <Icon aria-hidden="true" className="size-5" strokeWidth={2.2} />
            </span>
            <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold leading-tight">{title}</span>
                <span className="block text-xs text-muted-foreground">{sub}</span>
            </span>
            {href && <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
        </>
    )
    return (
        <motion.li initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4, ease }}>
            {href ? (
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                    className={`${base} border-border bg-background hover:-translate-y-0.5 hover:border-lime hover:shadow-[0_10px_30px_rgba(163,230,53,.25)]`}>
                    {body}
                </a>
            ) : (
                <div aria-disabled="true" className={`${base} cursor-not-allowed border-border bg-background/60 opacity-70`}>
                    {body}
                </div>
            )}
        </motion.li>
    )
}

const ChatWidget = () => {
    const reduce = useReducedMotion()
    const [open, setOpen] = useState(false)
    const root = useRef(null)

    // close on Escape or click outside
    useEffect(() => {
        if (!open) return
        const key = (e) => e.key === 'Escape' && setOpen(false)
        const click = (e) => root.current && !root.current.contains(e.target) && setOpen(false)
        document.addEventListener('keydown', key)
        document.addEventListener('pointerdown', click)
        return () => {
            document.removeEventListener('keydown', key)
            document.removeEventListener('pointerdown', click)
        }
    }, [open])

    const wa = LIVE ? `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(WA_MESSAGE)}` : null
    const tel = LIVE ? `tel:+${PHONE_DIGITS}` : null

    return (
        <div ref={root} className="fixed bottom-5 right-5 z-[90] sm:bottom-6 sm:right-6"
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
            <AnimatePresence>
                {open && (
                    <motion.div
                        role="dialog" aria-label="Contact iSnap"
                        initial={reduce ? false : { opacity: 0, y: 16, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.96 }}
                        transition={{ duration: 0.3, ease }}
                        style={{ transformOrigin: 'bottom right' }}
                        className="absolute bottom-[4.5rem] right-0 w-[calc(100vw-2.5rem)] max-w-[20.5rem] overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_60px_rgba(20,40,10,.28)]">
                        {/* header */}
                        <div className="relative bg-[#08100c] px-5 pb-5 pt-4 text-white">
                            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_90%_0%,rgba(198,243,91,.28),transparent)]" />
                            <div className="relative flex items-start justify-between">
                                <div>
                                    <p className="font-display text-xl font-extrabold">Let's talk.</p>
                                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/70">
                                        <span className="relative flex size-2">
                                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime-400 opacity-70" />
                                            <span className="relative inline-flex size-2 rounded-full bg-lime-400" />
                                        </span>
                                        We usually reply quickly
                                    </p>
                                </div>
                                <button type="button" onClick={() => setOpen(false)} aria-label="Close"
                                    className="grid size-8 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
                                    <X className="size-4" />
                                </button>
                            </div>
                        </div>

                        {/* options */}
                        <div className="p-4">
                            <p className="mb-3 text-xs font-semibold text-muted-foreground">
                                {LIVE ? PHONE_DISPLAY : `Dummy number · ${PHONE_DISPLAY}`}
                            </p>
                            <ul className="space-y-2.5">
                                <Option icon={MessageCircle} title="WhatsApp" delay={0.1} href={wa}
                                    sub={LIVE ? 'Chat with our team' : 'Real number coming soon'}
                                    tone="bg-[#25D366] text-white" />
                                <Option icon={Phone} title="Direct call" delay={0.18} href={tel}
                                    sub={LIVE ? 'Speak to an expert' : 'Real number coming soon'}
                                    tone="bg-lime text-lime-foreground" />
                            </ul>
                            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                                <Clock aria-hidden="true" className="size-3" /> Free consultation
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* floating button */}
            <div className="relative">
                {!open && !reduce && (
                    <motion.span aria-hidden="true" className="absolute inset-0 rounded-full bg-lime"
                        animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }} />
                )}
                <motion.button type="button" onClick={() => setOpen((o) => !o)}
                    aria-label={open ? 'Close contact options' : 'Open contact options'} aria-expanded={open}
                    whileHover={reduce ? undefined : { scale: 1.08 }} whileTap={{ scale: 0.94 }}
                    className="relative grid size-14 place-items-center rounded-full bg-lime text-lime-foreground shadow-[0_10px_30px_rgba(120,170,20,.5)] ring-4 ring-background/70 sm:size-16">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.span key={open ? 'x' : 'chat'}
                            initial={{ rotate: -80, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }}
                            exit={{ rotate: 80, opacity: 0, scale: 0.6 }} transition={{ duration: 0.2 }}>
                            {open ? <X className="size-6" strokeWidth={2.4} /> : <MessageCircle className="size-6 sm:size-7" strokeWidth={2.2} />}
                        </motion.span>
                    </AnimatePresence>
                </motion.button>
            </div>
        </div>
    )
}

export default ChatWidget