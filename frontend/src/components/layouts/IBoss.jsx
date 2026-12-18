import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Inbox, RefreshCw, Sparkles, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { logos } from './Marquee'

/*
 * iBOSS (website architecture reference, page 3), iSnap's hero tool.
 *   Intro:   inside the same light window as the flow, styled like a product
 *            listing: app-style iBOSS icon, name, "AI agent" tag and CTA; then
 *            the reference title and line with three short benefits.
 *   Flow:    01 Your channels -> 02 iBOSS AI agent -> 03 What you get.
 *            The agent works through the six reference features (wording
 *            unchanged) one at a time: the active card lights up, its line
 *            from the core runs, and its small animation shows the task.
 * The owner asked for these animations, so they also run with reduced motion
 * (framer-motion's default). Light theme, no dashboard mock-up.
 */

const logo = Object.fromEntries(logos.map((item) => [item.name, item.asset]))

const channels = ['Amazon', 'Flipkart', 'Myntra', 'Blinkit', 'Zepto', 'D2C store']
const STEP_MS = 2600
const loop = { repeat: Infinity, ease: 'easeInOut' }

/* ---------- Small task animations (run only on the active card) ---------- */

// Orders, inventory and sales bars coming together.
const MiniDashboard = ({ on }) => (
    <div className="flex h-7 items-end gap-1">
        {[0.5, 0.8, 0.65].map((base, index) => (
            <motion.span key={index} className="w-2 rounded-sm bg-[#0b0b0b]" style={{ height: `${base * 100}%`, originY: 1 }}
                animate={on ? { scaleY: [0.4, 1, 0.4] } : { scaleY: 1 }}
                transition={on ? { ...loop, duration: 1.4, delay: index * 0.15 } : { duration: 0.2 }} />
        ))}
    </div>
)

// A product tag sliding into its category slot.
const MiniMapping = ({ on }) => (
    <div className="relative flex h-7 w-12 items-center">
        <span className="absolute right-0 h-5 w-6 rounded-md border border-dashed border-[#0b0b0b]/40" />
        <motion.span className="relative h-4 w-5 rounded-sm bg-[#0b0b0b]"
            animate={on ? { x: [0, 24, 24, 0] } : { x: 24 }}
            transition={on ? { ...loop, duration: 2, times: [0, 0.4, 0.8, 1] } : { duration: 0.2 }} />
    </div>
)

// Stock syncing.
const MiniSync = ({ on }) => (
    <motion.span className="grid place-items-center"
        animate={on ? { rotate: 360 } : { rotate: 0 }}
        transition={on ? { repeat: Infinity, ease: 'linear', duration: 1.6 } : { duration: 0.2 }}>
        <RefreshCw className="size-6 text-[#0b0b0b]" strokeWidth={2.25} />
    </motion.span>
)

// A growth line drawing itself.
const MiniGrowth = ({ on }) => (
    <svg viewBox="0 0 48 28" className="h-7 w-12">
        <motion.path d="M2 24 L14 17 L24 20 L34 10 L46 4" fill="none" stroke="#0b0b0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            animate={on ? { pathLength: [0, 1, 1] } : { pathLength: 1 }}
            transition={on ? { ...loop, duration: 1.8, times: [0, 0.6, 1] } : { duration: 0.2 }} />
    </svg>
)

// An enquiry dropping into the inbox.
const MiniLeads = ({ on }) => (
    <div className="relative grid h-7 w-8 place-items-end justify-center">
        <motion.span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-[#0b0b0b]"
            animate={on ? { y: [-6, 8, 8], opacity: [0, 1, 0] } : { opacity: 0 }}
            transition={on ? { ...loop, duration: 1.4 } : { duration: 0.2 }} />
        <Inbox className="size-6 text-[#0b0b0b]" strokeWidth={2.25} />
    </div>
)

// Payout and order bars matching, then a tick.
const MiniPayments = ({ on }) => (
    <div className="flex h-7 items-center gap-1.5">
        <div className="space-y-1">
            <motion.span className="block h-1.5 rounded-full bg-[#0b0b0b]" animate={on ? { width: [10, 22, 22] } : { width: 22 }}
                transition={on ? { ...loop, duration: 1.8 } : { duration: 0.2 }} />
            <span className="block h-1.5 w-5.5 rounded-full bg-[#0b0b0b]/30" />
        </div>
        <motion.span className="grid size-4 place-items-center rounded-full bg-[#0b0b0b]"
            animate={on ? { scale: [0, 0, 1, 1] } : { scale: 1 }}
            transition={on ? { ...loop, duration: 1.8, times: [0, 0.5, 0.65, 1] } : { duration: 0.2 }}>
            <Check className="size-2.5 text-lime" strokeWidth={4} />
        </motion.span>
    </div>
)

const features = [
    { title: 'One dashboard', text: 'Orders, inventory and sales from every channel in one place.', Mini: MiniDashboard },
    { title: 'AI catalog mapping', text: 'AI maps your products to the right marketplace and quick commerce categories.', Mini: MiniMapping },
    { title: 'Inventory sync', text: 'Stock updates flow to every channel, reducing cancellations.', Mini: MiniSync },
    { title: 'Growth analytics', text: 'Track ads, sales and returns, and see what to do next.', Mini: MiniGrowth },
    { title: 'Lead & enquiry tracking', text: 'B2B and export enquiries captured and followed up.', Mini: MiniLeads },
    { title: 'Payment reconciliation', text: 'Know exactly what each platform paid and why.', Mini: MiniPayments },
]

/* ---------- Flow pieces ---------- */

// Vertical centre of row i of 6 equal rows, in % of the column height.
const rowY = (index) => ((index + 0.5) / 6) * 100

/* Curves between six rows on one side and the middle of the other; `active` row runs in lime. */
const Connector = ({ fromLeft, active }) => (
    <div className="relative h-full">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
            {channels.map((_, index) => {
                const y = rowY(index)
                const d = fromLeft ? `M0,${y} C55,${y} 45,50 100,50` : `M0,50 C55,50 45,${y} 100,${y}`
                const on = index === active
                return on ? (
                    <motion.path key={`${index}-on`} d={d} fill="none" stroke="var(--brand-green)" strokeWidth="2.5" strokeDasharray="6 6"
                        vectorEffect="non-scaling-stroke" animate={{ strokeDashoffset: [0, -24] }}
                        transition={{ repeat: Infinity, ease: 'linear', duration: 0.8 }} />
                ) : (
                    <path key={index} d={d} fill="none" stroke="#0b0b0b" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
                )
            })}
        </svg>
        {channels.map((_, index) => (
            <span key={index} aria-hidden="true" style={{ top: `${rowY(index)}%` }}
                className={`absolute size-2 -translate-y-1/2 rounded-full ring-2 ring-white ${index === active ? 'bg-[#0b0b0b]' : 'bg-lime'} ${fromLeft ? '-left-1' : '-right-1'}`} />
        ))}
    </div>
)

const Step = ({ number, children, className = '' }) => (
    <p className={`mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 ${className}`}>
        <span className="grid size-6 place-items-center rounded-full bg-lime text-[10px] font-bold tracking-normal text-[#0b0b0b]">{number}</span>
        {children}
    </p>
)

const IDot = () => (
    <span className="relative inline-block">
        ı<span className="absolute left-1/2 top-[0.07em] size-[0.2em] -translate-x-1/2 rounded-full bg-lime" />
    </span>
)

const Core = ({ task }) => (
    <div className="relative mx-auto grid size-60 place-items-center sm:size-72">
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--lime)_35%,white)_0%,transparent_70%)]" />
        <motion.span aria-hidden="true" className="absolute inset-3 rounded-full border border-dashed border-[#0b0b0b]/20"
            animate={{ rotate: 360 }} transition={{ repeat: Infinity, ease: 'linear', duration: 40 }} />

        <div className="relative grid size-44 place-items-center rounded-full sm:size-52 border border-lime bg-white shadow-[0_30px_60px_-30px_rgba(60,90,20,0.6)]">
            <div className="px-6 text-center">
                <span aria-hidden="true" className="inline-flex items-end text-4xl font-extrabold sm:text-5xl leading-none tracking-tighter text-[#0b0b0b]">
                    <IDot />BOSS
                </span>
                <span className="sr-only">iBOSS</span>
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-[11px] font-bold text-[#0b0b0b]">
                    <Sparkles aria-hidden="true" className="size-3" />AI agent
                </p>
                <p aria-hidden="true" className="mt-2 h-4 truncate text-[10px] font-medium text-stone-500">Working on: {task}</p>
            </div>
        </div>
    </div>
)

/* A "what you get" card. The active one is what the agent is doing now. */
const FeatureCard = ({ feature, index, on }) => {
    const { title, text, Mini } = feature
    return (
        <div className={`relative flex h-full w-full items-center gap-3.5 overflow-hidden rounded-2xl border px-3.5 py-2.5 transition-colors duration-500 ${
            on ? 'border-lime bg-[color-mix(in_oklab,var(--lime)_16%,white)] shadow-[0_14px_30px_-18px_rgba(60,90,20,0.7)]' : 'border-black/5 bg-white'}`}>
            {/* Task animation */}
            <span aria-hidden="true" className={`grid size-12 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${on ? 'bg-lime' : 'bg-[#f3f5ee]'}`}>
                <Mini on={on} />
            </span>
            <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold leading-tight text-[#0b0b0b]">{title}</h3>
                    {on && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-lime bg-white px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-[#0b0b0b]">
                            <motion.span className="size-1 rounded-full bg-[#0b0b0b]" animate={{ opacity: [1, 0.2, 1] }} transition={{ ...loop, duration: 1 }} />
                            Live
                        </span>
                    )}
                </div>
                <p className="mt-0.5 text-xs leading-4 text-[#0b0b0b]/60">{text}</p>
            </div>
            <span aria-hidden="true" className="absolute right-3 top-2 text-[10px] font-extrabold text-[#0b0b0b]/20">{String(index + 1).padStart(2, '0')}</span>
        </div>
    )
}

const IBoss = () => {
    const [active, setActive] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => setActive((index) => (index + 1) % features.length), STEP_MS)
        return () => clearInterval(timer)
    }, [])

    return (
        <section id="iboss" aria-labelledby="iboss-title" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                {/* One window: heading bar on top, flow below. */}
                <div className="relative overflow-hidden rounded-[1.5rem] border border-lime/60 bg-[#fafbf7] p-4 sm:rounded-[2rem] sm:p-8 lg:p-10">
                    {/* Faint lime glow behind the product icon. */}
                    <span aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--lime)_45%,transparent)_0%,transparent_70%)]" />
                    <div className="relative">
                    {/* Intro: a product-style header, so a new featured tool is obvious. */}
                    <div className="border-b border-black/10 pb-6 sm:pb-8">
                        {/* Product identity row */}
                        <div className="flex flex-wrap items-center justify-between gap-5">
                            <div className="flex items-center gap-4">
                                {/* App-style icon */}
                                <span aria-hidden="true" className="relative grid size-12 shrink-0 sm:size-16 place-items-center rounded-2xl border border-lime bg-white shadow-[0_12px_28px_-16px_rgba(60,90,20,0.7)]">
                                    <span className="text-2xl font-extrabold leading-none tracking-tighter text-[#0b0b0b]"><IDot />B</span>
                                    <span className="absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-lime ring-2 ring-white">
                                        <Sparkles className="size-3 text-[#0b0b0b]" />
                                    </span>
                                </span>
                                <div>
                                    <p className="flex items-center gap-2">
                                        <span className="text-xl font-extrabold tracking-tight text-[#0b0b0b]">iBOSS</span>
                                        <span className="rounded-full bg-lime px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0b0b0b]">AI agent</span>
                                    </p>
                                    <p className="mt-0.5 text-xs font-medium text-stone-500">iSnap Business Operating System · built in-house</p>
                                </div>
                            </div>
                            <Button asChild variant="brand" size="nav" className="hidden sm:inline-flex">
                                <Link to="/contact">Get iBOSS for your brand</Link>
                            </Button>
                        </div>

                        {/* Title and line (reference wording) */}
                        <div className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
                            <h2 id="iboss-title" className="text-3xl font-bold leading-[1.15] tracking-tight text-[#0b0b0b] sm:text-4xl">
                                <span className="sr-only">iBOSS: </span>Run your entire online business from{' '}
                                <span className="text-lime">one place</span>
                            </h2>
                            <div>
                                <p className="text-[15px] leading-7 text-muted-foreground">
                                    Our in-house technology platform brings every marketplace, store and campaign together,
                                    with AI that tells you where to grow next.
                                </p>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {['Every channel, one place', 'Fewer cancellations', 'Know what to do next'].map((point) => (
                                        <li key={point} className="flex items-center gap-1.5 rounded-full border border-lime/60 bg-white py-1 pl-1 pr-3 text-xs font-semibold text-[#0b0b0b]">
                                            <span aria-hidden="true" className="grid size-4.5 place-items-center rounded-full bg-lime">
                                                <Check className="size-2.5 text-[#0b0b0b]" strokeWidth={3.5} />
                                            </span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <Button asChild variant="brand" size="nav" className="mt-6 sm:hidden">
                            <Link to="/contact">Get iBOSS for your brand</Link>
                        </Button>
                    </div>

                    {/* Flow: channels -> iBOSS -> what you get */}
                    <div className="mt-8 grid gap-10 xl:grid-cols-[11rem_1fr_auto_1fr_minmax(0,23rem)] xl:gap-0">
                        {/* 01 Your channels */}
                        <div>
                            <Step number="01">Your channels</Step>
                            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 xl:h-120 xl:grid-cols-1 xl:grid-rows-6 xl:gap-0">
                                {channels.map((name) => (
                                    <li key={name} className="flex items-center xl:py-1.5">
                                        <span className="flex h-11 w-full items-center justify-center rounded-full border border-black/10 bg-white px-3 sm:h-12 sm:px-4">
                                            {logo[name]
                                                ? <img src={logo[name]} alt={name} loading="lazy" className="h-4 w-auto max-w-24 object-contain" />
                                                : (
                                                    // No logo asset: an icon + wordmark lockup sized like the marketplace logos.
                                                    <span className="flex items-center gap-1.5 text-[#0b0b0b]">
                                                        <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-md bg-lime">
                                                            <Store className="size-3.5 text-[#0b0b0b]" strokeWidth={2.5} />
                                                        </span>
                                                        <span className="text-sm font-bold leading-none tracking-tight">{name}</span>
                                                    </span>
                                                )}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="hidden pt-10 xl:block"><div className="h-120"><Connector fromLeft active={active} /></div></div>

                        {/* 02 iBOSS */}
                        <div className="flex flex-col items-center">
                            <Step number="02" className="xl:justify-center">iBOSS works</Step>
                            <div className="flex flex-1 items-center">
                                <Core task={features[active].title} />
                            </div>
                        </div>

                        <div className="hidden pt-10 xl:block"><div className="h-120"><Connector active={active} /></div></div>

                        {/* 03 What you get */}
                        <div>
                            <Step number="03">What you get</Step>
                            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:h-120 xl:grid-cols-1 xl:grid-rows-6 xl:gap-0">
                                {features.map((feature, index) => (
                                    <li key={feature.title} className="flex items-center xl:py-1">
                                        <FeatureCard feature={feature} index={index} on={index === active} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default IBoss
