import React from 'react'
import { Button } from '../ui/button'
import { Sparkles } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import HeroDashboard from './HeroDashboard'
import { Link } from 'react-router-dom'
import { Factory, LayoutGrid, Globe, Clock } from 'lucide-react'


const heroMetrics = [
    { icon: Factory, value: 100, suffix: "+", label: "Manufacturers empowered" },
    { icon: LayoutGrid, value: 30, suffix: "+", label: "Categories supported" },
    { icon: Globe, value: 6, suffix: "", label: "Global regions" },
    { icon: Clock, value: 10, suffix: " days", label: "To go live" },
]

const Hero = () => {

    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
    const opacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.35]);
    // const filter = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(4px)"]);
    const dashboardY = useTransform(scrollYProgress, [0, 1], [0, -55]);
    return (
        <section id="top" ref={ref} className="relative overflow-hidden border-b border-border">
            <motion.div style={{ scale, opacity}} className="hero-scroll-content mx-auto grid max-w-[90rem] gap-10 px-5 py-12 sm:px-6 md:py-16 lg:grid-cols-[1.45fr_1fr] lg:items-center lg:gap-14 lg:py-20">
                <div>
                    <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 text-[10px] sm:text-sm font-semibold text-link border border-border rounded-4xl px-3 py-1.5 sm:px-4 sm:py-2  ">
                        <Sparkles aria-hidden="true" className="size-4 shrink-0" />Global eCommerce growth platform
                    </motion.p>
                    <h1 className="mt-6 text-2xl sm:text-4xl font-bold leading-[1.08] sm:text-5xl xl:text-6xl">
                        <span className="block overflow-hidden pb-1"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.95, delay: 1.65, ease: [0.22, 1, 0.36, 1] }} className="block">Sell in every market.</motion.span></span>
                        <span className="mt-1 block overflow-hidden pb-1 text-link"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.95, delay: 1.8, ease: [0.22, 1, 0.36, 1] }} className="block">Grow in every country.</motion.span></span>
                    </h1>
                    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 2, ease: [0.22, 1, 0.36, 1] }}>
                        <p className="mt-7 max-w-2xl text-sm sm:text-lg leading-5 sm:leading-8 text-muted-foreground">iSnap is a global eCommerce service platform for brands and manufacturers. We launch, manage and grow your business on marketplaces, quick commerce and your own brand store, in India and around the world, with a dedicated key account manager. Our upcoming iBoss workspace will bring performance analytics together in one AI-powered dashboard.</p>
                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 ">
                            <Button asChild size="lg" className="h-12 bg-lime px-3 text-sm sm:text-base sm:px-6 font-bold text-lime-foreground hover:bg-lime/85"><Link to="/contact">Start selling smarter</Link></Button>
                            <Button asChild variant="link" className="h-12 px-0 font-semibold text-link underline underline-offset-4"><Link to="/" hash="journey">See how it works</Link></Button>
                        </div>
                        <p className="mt-5 text-sm text-muted-foreground">Free consultation.</p>

                        <dl className="mt-8 grid grid-cols-2 gap-y-10 border-t border-border pt-8 sm:grid-cols-4">
                            {heroMetrics.map(({ icon: Icon, value, suffix, label }, index) => (
                                <div
                                    key={label}
                                    className={[
                                        'flex min-w-0 flex-col items-center px-3 text-center',
                                        // mobile: divider before the 2nd column (items 2 and 4)
                                        index % 2 === 1 ? 'border-l border-border' : '',
                                        // desktop: divider before the 3rd item too, so all 4 are separated
                                        index === 2 ? 'sm:border-l sm:border-border' : '',
                                    ].join(' ')}
                                >
                                    <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-foreground sm:size-12">
                                        <Icon aria-hidden="true" className="size-5 sm:size-6" strokeWidth={1.75} />
                                    </span>

                                    <dd className="mt-3 whitespace-nowrap font-display text-2xl font-extrabold leading-none text-foreground sm:text-3xl">
                                        {value}{suffix}
                                    </dd>
                                    <dt className="mt-2 text-sm leading-snug text-muted-foreground">
                                        {label}
                                    </dt>
                                </div>
                            ))}
                        </dl>
                    </motion.div>
                </div>
                <motion.div style={{ y: dashboardY }} className="hero-dashboard-parallax min-w-0">
                    <motion.div initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.65, ease: [0.22, 1, 0.36, 1] }}>
                        <HeroDashboard />
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    )
}

export default Hero
