import { Button } from '../ui/button'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Factory, LayoutGrid, Globe, Clock, ArrowRight } from 'lucide-react'
import { HeroStage, HeroTimeline } from './HeroJourney'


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
    const dashboardY = useTransform(scrollYProgress, [0, 1], [0, -55]);
    return (
        <section id="top" className="relative overflow-hidden bg-[#fbf3e4]">
            <div className="relative lg:aspect-[1376/768]">
                <HeroStage />

                <div className="relative z-10 px-5 py-10 sm:px-6 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[46%] lg:flex-col lg:justify-start lg:px-0 lg:py-0 lg:pl-[4.3%] lg:pt-[5.5%]">
                    <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                        className="inline-flex w-fit items-center rounded-full bg-lime-300 px-4 py-2 text-xs font-bold text-emerald-950 sm:text-sm lg:px-[1.3vw] lg:py-[.6vw] lg:text-[1.15vw]">
                        For manufacturers and brands
                    </motion.p>

                    <h1 className="mt-5 text-3xl font-bold leading-[1.08] tracking-tight text-emerald-950 sm:text-4xl lg:mt-[1.6vw] lg:max-w-[38vw] lg:text-[3.3vw]">
                        <span className="block overflow-hidden pb-1">
                            <motion.span initial={{ y: '110%' }} animate={{ y: 0 }}
                                transition={{ duration: 0.95, delay: 1.65, ease: [0.22, 1, 0.36, 1] }} className="block">
                                We take your products from your shelf to every marketplace.
                            </motion.span>
                        </span>
                    </h1>

                    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 2, ease: [0.22, 1, 0.36, 1] }}>
                        <p className="mt-4 max-w-md text-sm leading-6 text-emerald-950/80 sm:text-base lg:mt-[1.4vw] lg:max-w-[30vw] lg:text-[1.2vw] lg:leading-[1.55]">
                            iSnap is a growth partner for manufacturers and brands. We launch, manage and grow your business on marketplaces, quick commerce and your own brand store.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-4 lg:mt-[2vw]">
                            <Button asChild size="lg" className="h-12 bg-lime font-bold text-lime-foreground hover:bg-lime/85 lg:h-[3.6vw] lg:px-[2vw] lg:text-[1.2vw]">
                                <Link to="/contact">Start selling <ArrowRight /></Link>
                            </Button>
                            <Button asChild variant="outline" className="h-12 rounded-full border-emerald-950/40 bg-transparent text-emerald-950 lg:h-[3.6vw] lg:px-[2vw] lg:text-[1.2vw]">
                                <Link to="/" hash="journey">See how it works</Link>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>

            <HeroTimeline />


        </section>

    )
}

export default Hero
