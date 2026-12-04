import { MotionConfig, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Tag, Layers, Rocket, Megaphone, BarChart3 } from 'lucide-react'

import brandCatalog from '@/assets/How-it-works logos/step-1.jpg'
import aiCatalogMapping from '@/assets/How-it-works logos/step-2.jpg'
import marketplaceLaunch from '@/assets/How-it-works logos/step-3.jpg'
import campaignGrowth from '@/assets/How-it-works logos/step-4.jpg'
import ibossAnalytics from '@/assets/How-it-works logos/step-5.jpg'
import warehouseHero from '@/assets/How-it-works logos/Hero.png'


const ease = [0.22, 1, 0.36, 1]

const steps = [
    {
        n: '01',
        icon: Tag,
        title: 'Share your brand & products',
        text: 'Send your catalog, brand details and target markets.',
        image: brandCatalog,
        alt: 'A camera photographing a brand’s bottled product',
    },
    {
        n: '02',
        icon: Layers,
        title: 'AI business mapping & catalog design',
        text: 'AI maps your offering to the right eCommerce and quick commerce categories.',
        image: aiCatalogMapping,
        alt: 'Product mapping, categories, pricing and listings on a laptop',
    },
    {
        n: '03',
        icon: Rocket,
        title: 'Go live across key platforms',
        text: 'Storefronts and listings launch on marketplaces, quick commerce and your D2C store.',
        image: marketplaceLaunch,
        alt: 'Marketplace logos displayed on a laptop',
    },
    {
        n: '04',
        icon: Megaphone,
        title: 'Launch campaigns & drive growth',
        text: 'Our team runs performance ads and optimises every week.',
        image: campaignGrowth,
        alt: 'A campaign performance chart and product listing on a laptop',
    },
    {
        n: '05',
        icon: BarChart3,
        title: 'Track everything in iBoss',
        text: 'Sales, fulfilment, returns and customers, all in one dashboard.',
        image: ibossAnalytics,
        alt: 'An iSnap parcel on a warehouse conveyor with an order delivered confirmation',
    },
]

const Card = ({ s, i }) => {
    const reduce = useReducedMotion()
    const pointerX = useMotionValue(0)
    const pointerY = useMotionValue(0)
    const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), { stiffness: 180, damping: 22 })
    const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 22 })
    const Icon = s.icon

    const tilt = (event) => {
        if (reduce || event.pointerType === 'touch') return
        const bounds = event.currentTarget.getBoundingClientRect()
        pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5)
        pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5)
    }

    const reset = () => {
        pointerX.set(0)
        pointerY.set(0)
    }

    return (
        <motion.li
            initial={reduce ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.7, delay: i * 0.07, ease }}
            className="journey-step"
        >
            <motion.article
                onPointerMove={tilt}
                onPointerLeave={reset}
                style={{ rotateX, rotateY, rotateZ: reduce ? 0 : [-2, 1, -1, 2, -1][i], transformStyle: 'preserve-3d' }}
                whileHover={reduce ? undefined : { y: -10, rotateZ: 0 }}
                transition={{ duration: 0.35, ease }}
                className="journey-card"
            >
                <div className="journey-photo">
                    <img
                        src={s.image}
                        alt={s.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="journey-copy" style={{ transform: 'translateZ(24px)' }}>
                    <div className="journey-step-heading">
                        <span className="journey-icon"><Icon aria-hidden="true" className="size-6" strokeWidth={2} /></span>
                        <h3 className="font-display text-lg font-extrabold leading-[1.12] text-foreground">
                            <span className="block text-sm">{s.n}</span>{s.title}
                        </h3>
                    </div>
                    <p className="mt-3 text-center text-sm leading-snug text-muted-foreground">{s.text}</p>
                </div>
            </motion.article>
        </motion.li>
    )
}

const HowItWorks = () => {
    const reduce = useReducedMotion()
    const wave = 'M0 20 C75 -5 125 -5 200 20 S325 45 400 20 S525 -5 600 20 S725 45 800 20 S925 -5 1000 20'

    return (
        <MotionConfig reducedMotion="user">
            <section id="journey" aria-labelledby="how-title" className="journey-section">
                <div className="journey-hero">
                    <img src={warehouseHero} alt="An iSnap team member in the warehouse beside a branded parcel" loading="lazy" className="journey-hero-image" />
                    <div className="journey-hero-wash" aria-hidden="true" />
                    <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }} className="journey-intro">
                        <p className="flex items-center gap-3 text-sm font-extrabold uppercase text-link">
                            How it works
                            <svg viewBox="0 0 40 10" className="w-10 text-lime" aria-hidden="true">
                                <motion.path
                                    d="M0 6 Q5 0 10 5 T20 5 T30 5 T40 4"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    initial={{ pathLength: 0 }}
                                    whileInView={{ pathLength: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2 }}
                                />
                            </svg>
                        </p>
                        <h2 id="how-title" className="mt-3 max-w-[39rem] font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl xl:text-5xl">
                            From catalog to customers in five steps
                        </h2>
                        <p className="mt-4 max-w-[33rem] text-base leading-snug text-muted-foreground sm:text-lg">
                            A simple, end-to-end journey to take your products from your shelf to every marketplace and beyond.
                        </p>
                    </motion.div>
                </div>
                <div className="journey-cards-wrap">
                    <ol className="journey-cards">
                        <svg
                            viewBox="0 0 1000 40"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            className="journey-connector"
                        >
                            <path d={wave} fill="none" stroke="var(--lime)" strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity=".2" />
                            <motion.path
                                d={wave}
                                fill="none"
                                stroke="var(--lime)"
                                strokeWidth="3"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                                initial={reduce ? false : { pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.8, ease }}
                            />
                            {[200, 400, 600, 800].map(x => <circle key={x} cx={x} cy="20" r="6" fill="var(--lime)" />)}
                        </svg>
                        {steps.map((step, index) => <Card key={step.n} s={step} i={index} />)}
                    </ol>
                </div>

                <div className="mx-auto max-w-4xl px-5 pb-8 sm:px-6">
                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease }}
                        className="flex flex-col items-center gap-3 rounded-3xl border border-lime bg-card/80 px-6 py-4 text-center sm:flex-row sm:rounded-full sm:text-left"
                    >
                        <span className="flex items-center gap-2 font-display text-2xl font-extrabold sm:border-r sm:border-border sm:pr-5">
                            <BarChart3 aria-hidden="true" className="size-6 text-link" />iBoss
                        </span>
                        <p className="text-sm"><b>Track. Analyse. Grow.</b> Get deep insights into your sales, ads and performance with iBoss.</p>
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    )
}

export default HowItWorks
