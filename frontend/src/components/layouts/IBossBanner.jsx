import { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useInView } from 'framer-motion'
import { UserCheck, Layers, Store, Package, Megaphone, BarChart3, Sparkles } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

const modules = [
    { icon: UserCheck, label: 'Onboarding' },
    { icon: Layers,    label: 'Catalogue' },
    { icon: Store,     label: 'Listings' },
    { icon: Package,   label: 'Orders' },
    { icon: Megaphone, label: 'Ads' },
    { icon: BarChart3, label: 'Reports' },
    { icon: Sparkles,  label: 'AI insights' },
]

const IBossBanner = () => {
    const ref = useRef(null)
    const inView = useInView(ref, { margin: '-10% 0px' })
    const [active, setActive] = useState(0)

    useEffect(() => {
        if (!inView) return
        const t = setInterval(() => setActive((i) => (i + 1) % modules.length), 1300)
        return () => clearInterval(t)
    }, [inView])

    return (
        <MotionConfig reducedMotion="user">
            <section id="iboss" ref={ref} aria-label="iBoss, Business Operating System"
                className="relative mx-2 sm:mx-auto my-8 max-w-7xl scroll-mt-24 overflow-hidden rounded-3xl bg-[#08100c] px-5 py-8 text-white shadow-xl sm:px-8 lg:my-12">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_85%_50%,rgba(198,243,91,.18),transparent)]" />

                <div className="relative grid items-center gap-8 lg:grid-cols-[auto_1fr_auto] lg:gap-10">

                    {/* Name */}
                    <div className="lg:border-r lg:border-white/15 lg:pr-10">
                        <div className="flex items-end font-display text-5xl font-extrabold leading-none sm:text-6xl" aria-label="iBoss">
                            <span className="relative inline-block">
                                <span className="text-white">ı</span>
                                <motion.span aria-hidden="true"
                                    className="absolute left-1/2 top-[0.08em] size-[0.2em] -translate-x-1/2 rounded-full bg-lime-400"
                                    animate={{ scale: [1, 1.5, 1], boxShadow: ['0 0 0 rgba(198,243,91,0)', '0 0 22px rgba(198,243,91,.95)', '0 0 0 rgba(198,243,91,0)'] }}
                                    transition={{ duration: 2.4, repeat: Infinity }} />
                            </span>
                            <span>BOSS</span>
                        </div>
                        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-lime-300">Business Operating System</p>
                    </div>

                    {/* Tagline + modules */}
                    <div>
                        <p className="font-display text-xl font-extrabold sm:text-2xl">
                            {['Track.', 'Analyse.', 'Grow.'].map((w, i) => (
                                <motion.span key={w} className={`mr-2 inline-block ${i === 2 ? 'text-lime-400' : ''}`}
                                    initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                                    transition={{ delay: 0.2 + i * 0.25, duration: 0.6, ease }}>{w}</motion.span>
                            ))}
                        </p>

                        <ul className="mt-4 flex flex-wrap gap-2">
                            {modules.map((m, i) => {
                                const Icon = m.icon
                                const on = i === active
                                return (
                                    <motion.li key={m.label}
                                        initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                                        transition={{ delay: 0.5 + i * 0.08, duration: 0.4, ease }}
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-1.5 sm:px-3 py-1.5 text-xs font-semibold transition-all duration-500 sm:text-sm ${
                                            on ? 'border-lime-400 bg-lime-400 text-black shadow-[0_0_22px_rgba(198,243,91,.7)]' : 'border-white/20 bg-white/5 text-white/80'}`}>
                                        <Icon aria-hidden="true" className="size-3.5 sm:size-4" strokeWidth={2} />
                                        {m.label}
                                    </motion.li>
                                )
                            })}
                        </ul>
                    </div>

                    {/* Dashboard preview */}
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-full rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md lg:w-72">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-white/80">Performance</span>
                            <span className="rounded bg-lime-400 px-1.5 py-0.5 text-[10px] font-bold text-black">Sample data</span>
                        </div>
                        <svg viewBox="0 0 200 70" className="mt-2 w-full" aria-hidden="true">
                            <motion.path d="M0 58 L30 48 L60 52 L95 30 L130 36 L200 6" fill="none" stroke="#c6f35b" strokeWidth="3"
                                strokeLinecap="round" strokeLinejoin="round"
                                initial={{ pathLength: 0 }} animate={inView ? { pathLength: [0, 1, 1] } : {}}
                                transition={{ duration: 3.5, times: [0, 0.5, 1], repeat: Infinity }} />
                            <motion.circle r="4" fill="#fff" cx="200" cy="6"
                                animate={inView ? { opacity: [0, 0, 1, 1, 0] } : {}} transition={{ duration: 3.5, repeat: Infinity }} />
                        </svg>
                        <div className="mt-1 grid grid-cols-3 gap-2 text-center text-[11px] text-white/70">
                            <span>Orders</span><span>Revenue</span><span>Ads</span>
                        </div>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    )
}

export default IBossBanner