import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, animate, motion, useInView } from 'framer-motion'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useBlogPage } from '@/lib/use-blog-page'

/*
 * About page. It has its own look on purpose (owner request): faint circuit-board backdrop, shiny
 * "tech-card" shadows, and headings that mix light and bold weight instead of the Home style.
 * The owner asked for these animations, so they also run with reduced motion.
 */

const words = ['Launch', 'List', 'Manage', 'Market', 'Deliver', 'Grow']
const steps = ['Audit', 'Launch', 'Catalog', 'Manage', 'Market', 'Deliver', 'Report', 'Grow']

const stats = [
    { value: 200, suffix: '+', label: 'Brands worked with' },
    { value: 20, suffix: '+', label: 'Marketplaces enabled' },
    { value: 15, suffix: '+', label: 'Specialised categories' },
    { value: 11, suffix: '', label: 'Core services' },
]

const pillars = [
    { name: 'Marketplace Management', scope: ['Account launch', 'Catalog', 'Daily operations'] },
    { name: 'D2C Website & Brand Store', scope: ['Website design', 'Payments', 'Shipping setup'] },
    { name: 'Digital Marketing', scope: ['SEO', 'Paid ads', 'Social media'] },
    { name: 'Supply Chain & Logistics', scope: ['3PL coordination', 'Tracking', 'Returns'] },
    { name: 'Technology & Analytics', scope: ['Sales analytics', 'Business reports', 'iBOSS (in development)'] },
]

const reasons = [
    { title: 'One integrated team', text: 'For your complete online business' },
    { title: 'Result-focused reports', text: 'Sent by email' },
    { title: 'Quick operational updates', text: 'On WhatsApp' },
    { title: 'Discounted shipping', text: 'Through 3PL partners, subject to availability' },
    { title: 'Professional execution', text: 'With timely service' },
    { title: 'Every sales channel', text: 'In one coordinated operating model' },
]

// Uses the image placed in src/assets/founder. Until there is one, only the dev server shows an empty frame.
const [founderPhoto] = Object.values(import.meta.glob('@/assets/founder/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }))
const showPhotoFrame = Boolean(founderPhoto) || import.meta.env.DEV

const useCycle = (length, delay) => {
    const [index, setIndex] = useState(0)
    useEffect(() => {
        const timer = setInterval(() => setIndex((current) => (current + 1) % length), delay)
        return () => clearInterval(timer)
    }, [length, delay])
    return index
}

// Shows the real number from the start, then counts up once when it scrolls into view.
const CountUp = ({ value, suffix }) => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true })
    useEffect(() => {
        if (!inView) return undefined
        const controls = animate(0, value, {
            duration: 1.4,
            ease: 'easeOut',
            onUpdate: (latest) => { if (ref.current) ref.current.textContent = `${Math.round(latest)}${suffix}` },
        })
        return () => controls.stop()
    }, [inView, value, suffix])
    return <span ref={ref} className="tabular-nums">{`${value}${suffix}`}</span>
}

// Slides into place without fading, so the content is always readable.
const Rise = ({ as = 'div', delay = 0, ...props }) => {
    const Tag = motion[as]
    return (
        <Tag
            initial={{ y: 36 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            {...props}
        />
    )
}

const headingClass = 'text-center text-[1.75rem] font-normal leading-tight tracking-tight text-[#0b0b0b] sm:text-4xl'
const cardHeadingClass = 'text-[1.75rem] font-normal leading-tight tracking-tight text-[#0b0b0b] sm:text-4xl'
const cardLeadClass = 'mt-4 text-lg font-bold leading-snug tracking-tight text-[#0b0b0b] sm:text-2xl sm:leading-snug'
const cardTextClass = 'mt-2.5 text-[15px] leading-7 text-muted-foreground'
const sectionClass = 'mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-14'

const RollingWord = () => {
    const active = useCycle(words.length, 1800)
    return (
        <div className="tech-card tech-sheen rounded-3xl p-6 sm:p-9">
            <p className="sr-only">We launch, list, manage, market, deliver and grow your brand online.</p>
            <div aria-hidden="true">
                <p className="text-lg text-[#0b0b0b]/60 sm:text-xl">We</p>
                <div className="relative h-16 overflow-hidden sm:h-24">
                    <AnimatePresence initial={false}>
                        <motion.p
                            key={active}
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '-100%' }}
                            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
                            className="absolute inset-0 flex items-center text-5xl font-extrabold tracking-tighter text-[#0b0b0b] sm:text-7xl"
                        >
                            {words[active].toLowerCase()}
                        </motion.p>
                    </AnimatePresence>
                </div>
                <p className="text-lg text-[#0b0b0b]/60 sm:text-xl">your brand online.</p>
                <div className="mt-6 flex gap-1.5">
                    {words.map((word, index) => (
                        <span key={word} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${index <= active ? 'bg-lime' : 'bg-black/10'}`} />
                    ))}
                </div>
            </div>
        </div>
    )
}

const StepSwitch = () => {
    const active = useCycle(steps.length, 1400)
    return (
        <ol className="tech-card mt-6 grid grid-cols-4 gap-1 rounded-3xl p-2 sm:mt-9 lg:grid-cols-8">
            {steps.map((step, index) => (
                <li key={step} className="relative grid h-14 place-items-center sm:h-16">
                    {index === active && (
                        <motion.span
                            layoutId="about-step"
                            aria-hidden="true"
                            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                            className="tech-key absolute inset-0 rounded-2xl"
                        />
                    )}
                    <span className="relative text-sm font-semibold text-[#0b0b0b] sm:text-base">{step}</span>
                </li>
            ))}
        </ol>
    )
}

// One panel, five columns (rows on phones). A lime line moves along the top to the active pillar.
const PillarPanel = () => {
    const active = useCycle(pillars.length, 2200)
    return (
        <ol className="tech-card mt-6 grid overflow-hidden rounded-3xl sm:mt-9 lg:grid-cols-5">
            {pillars.map(({ name, scope }, index) => (
                <li key={name} className="relative grid grid-cols-[2rem_1fr] border-black/10 px-5 py-4 not-first:border-t sm:px-7 lg:flex lg:flex-col lg:px-6 lg:py-8 lg:not-first:border-l lg:not-first:border-t-0">
                    <span
                        aria-hidden="true"
                        className={`absolute left-0 top-0 h-full w-1 origin-top bg-lime transition-transform duration-700 ease-out lg:h-1 lg:w-full lg:origin-left ${index === active ? 'scale-100' : 'scale-y-0 lg:scale-x-0 lg:scale-y-100'}`}
                    />
                    <span aria-hidden="true" className="pt-0.5 text-sm font-medium tabular-nums text-[#0b0b0b]/60">{index + 1}</span>
                    <h3 className="text-base font-bold leading-snug tracking-tight text-[#0b0b0b] lg:mt-8 lg:min-h-14 lg:text-xl lg:leading-7">{name}</h3>
                    <ul className="col-start-2 mt-1 flex flex-wrap text-sm leading-6 text-[#0b0b0b]/65 lg:mt-5 lg:block lg:border-t lg:border-black/10 lg:pt-4 lg:leading-7">
                        {scope.map((item) => (
                            <li key={item} className="not-last:after:content-[',\00a0'] lg:not-last:after:content-none">{item}</li>
                        ))}
                    </ul>
                </li>
            ))}
        </ol>
    )
}

// Circuit-board traces: [path, end x, end y]. A lime signal runs along each one.
const traces = [
    ['M0 60H150L210 120H330L380 170V250', 380, 250],
    ['M0 100H120L200 180H270L310 220V340', 310, 340],
    ['M0 140H90L170 220V300L230 360H400', 400, 360],
    ['M0 330H70L130 390H250L300 440', 300, 440],
    ['M0 370H50L150 470H360', 360, 470],
]

const Circuit = ({ className }) => (
    <svg viewBox="0 0 420 500" className={`absolute w-[26rem] lg:w-[34rem] ${className}`} fill="none">
        {traces.map(([path, x, y], index) => (
            <g key={path}>
                <path d={path} className="stroke-black/12" strokeWidth="1.25" />
                <path d={path} pathLength="1" className="circuit-signal stroke-lime" strokeWidth="2.5" strokeLinecap="round" style={{ animationDelay: `${index * -1.3}s` }} />
                <circle cx={x} cy={y} r="4.5" className="fill-white stroke-black/25" strokeWidth="1.25" />
            </g>
        ))}
    </svg>
)

const TechBackdrop = () => (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(11,11,11,0.13)_1px,transparent_1.2px)] bg-size-[22px_22px]" />
        <Circuit className="-right-24 top-0 -scale-x-100 lg:right-0" />
        <Circuit className="-left-40 top-[34%] lg:left-0" />
        <Circuit className="-right-40 top-[62%] -scale-x-100 lg:right-0" />
    </div>
)

const Founder = () => (
    <section aria-labelledby="founder-title" className={sectionClass}>
        <h2 id="founder-title" className={headingClass}>Our <strong className="font-extrabold">Founder</strong></h2>
        <Rise className={`tech-card mt-6 grid overflow-hidden rounded-3xl sm:mt-9 ${showPhotoFrame ? 'sm:grid-cols-[17rem_1fr] lg:grid-cols-[22rem_1fr]' : ''}`}>
            {showPhotoFrame && (
                <div className="p-2.5 pb-0 sm:p-3 sm:pr-0">
                    {founderPhoto ? (
                        <img src={founderPhoto} alt="Mallesh Chirra, Founder & CEO of iSnap" width={704} height={880} loading="lazy" className="aspect-square w-full rounded-2xl object-cover object-top sm:aspect-[4/5]" />
                    ) : (
                        <div className="grid aspect-square w-full place-items-center rounded-2xl border border-dashed border-black/25 bg-[#f7f7f6] text-sm text-[#0b0b0b]/65 sm:aspect-[4/5]">Founder photo</div>
                    )}
                </div>
            )}
            <div className="self-center p-6 sm:p-9 lg:p-14">
                <h3 className="text-xl font-semibold leading-tight tracking-tight text-[#0b0b0b] sm:text-2xl">Mallesh Chirra</h3>
                <p className="mt-1 text-sm text-[#0b0b0b]/65">Founder & CEO</p>
                {/* Needs the founder's explicit approval before going live (reference/website-content.md, section 7). */}
                <p className="mt-5 max-w-xl border-t border-black/10 pt-5 text-base font-medium leading-7 text-[#0b0b0b]">
                    Government School to Business Founder
                </p>
                <div className="mt-2 max-w-xl space-y-3 text-[15px] leading-7 text-muted-foreground">
                    <p>
                        Mallesh’s journey began in a government school and led to founding iSnap, a technology-enabled IT and
                        eCommerce development company incorporated in 2024.
                    </p>
                    <p>
                        Today, Mallesh leads iSnap with one clear direction: helping manufacturers and brands grow from local
                        markets to all of India, and then to the world.
                    </p>
                </div>
            </div>
        </Rise>
    </section>
)

const About = () => {
    useBlogPage(
        'About us | iSnap',
        'iSnap is a technology-enabled IT and eCommerce development company, helping manufacturers and brands grow online.',
    )

    return (
        <main className="relative isolate overflow-x-clip bg-white">
            <TechBackdrop />
            <section aria-labelledby="about-title" className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-9 pt-10 sm:px-8 sm:pb-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-20">
                <div>
                    <h1 id="about-title" className="text-[2.6rem] font-normal leading-[1.05] tracking-tighter text-[#0b0b0b] sm:text-6xl lg:text-7xl">
                        Your business{' '}
                        <strong className="font-extrabold">growth partner</strong>
                    </h1>
                    <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
                        One-stop internet business development partner for manufacturers and brands. Local to India to World.
                    </p>
                </div>
                <RollingWord />
            </section>

            <section aria-labelledby="glance-title" className={sectionClass}>
                <h2 id="glance-title" className={headingClass}>iSnap <strong className="font-extrabold">at a Glance</strong></h2>
                <dl className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
                    {stats.map(({ value, suffix, label }, index) => (
                        <Rise key={label} delay={index * 0.08} className="tech-card flex flex-col-reverse justify-end rounded-2xl p-4 sm:p-6">
                            <dt className="mt-2 text-[13px] leading-5 text-[#0b0b0b]/65 sm:text-sm">{label}</dt>
                            <dd className="text-4xl font-extrabold leading-none tracking-tighter text-[#0b0b0b] sm:text-5xl"><CountUp value={value} suffix={suffix} /></dd>
                        </Rise>
                    ))}
                </dl>
            </section>

            <section aria-label="About the company" className={`${sectionClass} grid gap-3.5 sm:gap-5 lg:grid-cols-2`}>
                <div className="tech-card rounded-3xl p-6 sm:p-9">
                    <h2 className={cardHeadingClass}>Who <strong className="font-extrabold">We Are</strong></h2>
                    <p className={cardLeadClass}>A technology-enabled IT and eCommerce development company.</p>
                    <p className={cardTextClass}>ISNAP ONLINE PVT LTD was incorporated in 2024 and works with manufacturers and brands across India and international markets.</p>
                </div>
                <div className="tech-card rounded-3xl p-6 sm:p-9">
                    <h2 className={cardHeadingClass}>What <strong className="font-extrabold">We Do</strong></h2>
                    <p className={cardLeadClass}>{words.map((word) => `${word}.`).join(' ')}</p>
                    <p className={cardTextClass}>You focus on manufacturing, products and offline business. We manage and grow your online business, end to end.</p>
                </div>
            </section>

            <section aria-labelledby="pillars-title" className={sectionClass}>
                <h2 id="pillars-title" className={headingClass}>Our Five <strong className="font-extrabold">Business Pillars</strong></h2>
                <PillarPanel />
            </section>

            <section aria-labelledby="process-title" className={sectionClass}>
                <h2 id="process-title" className={headingClass}>How <strong className="font-extrabold">We Work</strong></h2>
                <StepSwitch />
            </section>

            <section aria-labelledby="why-title" className={`${sectionClass} grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
                <h2 id="why-title" className="text-[1.75rem] font-normal leading-tight tracking-tight text-[#0b0b0b] sm:text-4xl lg:sticky lg:top-28 lg:self-start lg:text-5xl lg:leading-[1.1]">
                    Why <strong className="font-extrabold">iSnap?</strong>
                </h2>
                <ul>
                    {reasons.map(({ title, text }) => (
                        <Rise as="li" key={title} className="flex items-start gap-4 border-b border-black/10 py-3.5 first:pt-0 last:border-b-0 sm:gap-5 sm:py-5">
                            <span aria-hidden="true" className="tech-key mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[#0b0b0b] sm:size-7">
                                <Check className="size-3.5" strokeWidth={3} />
                            </span>
                            <div>
                                <h3 className="text-lg font-bold leading-snug tracking-tight text-[#0b0b0b] sm:text-2xl">{title}</h3>
                                <p className="mt-0.5 text-sm leading-6 text-[#0b0b0b]/65 sm:text-[15px]">{text}</p>
                            </div>
                        </Rise>
                    ))}
                </ul>
            </section>

            <Founder />

            <section aria-labelledby="about-cta" className={sectionClass}>
                <div className="tech-card tech-sheen flex flex-col items-center gap-5 rounded-3xl px-6 py-9 text-center sm:py-12">
                    <h2 id="about-cta" className={headingClass}>Let’s grow <strong className="font-extrabold">your brand.</strong></h2>
                    <Button asChild variant="brand" size="nav" className="text-white">
                        <Link to="/contact">Talk to the iSnap Team</Link>
                    </Button>
                </div>
            </section>
        </main>
    )
}

export default About
