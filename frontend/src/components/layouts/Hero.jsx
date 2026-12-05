import { Button } from '../ui/button'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChartNoAxesCombined, Handshake, PlayCircle, Star } from 'lucide-react'
import { HeroStage, HeroTimeline } from './HeroJourney'

const ease = [0.22, 1, 0.36, 1];

const Hero = () => {
    const reducedMotion = useReducedMotion();
    return (
        <section id="top" className="relative overflow-hidden bg-[#fbf3e4]">
            <div className="relative lg:aspect-[1376/768]">
                <HeroStage />

                {/* <div className="relative z-10 px-5 py-10 sm:px-6 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[46%] lg:flex-col lg:justify-start lg:px-0 lg:py-0 lg:pl-[4.3%] lg:pt-[5.5%]">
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
                </div> */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10"
                    style={{
                        background:
                            "linear-gradient(90deg, rgba(251,245,232,0.99) 0%, rgba(251,245,232,0.95) 25%, rgba(251,245,232,0.78) 39%, rgba(251,245,232,0.24) 57%, rgba(251,245,232,0.05) 100%)",
                    }}
                />

                <div className="relative mx-auto min-h-[720px] max-w-[1720px] px-5 pb-12 pt-12 sm:px-8 lg:min-h-0 lg:aspect-[1376/768] lg:px-0 lg:pb-0 lg:pt-0">
                    {/* LEFT: headline and CTAs */}
                    <div className="relative z-20 max-w-xl lg:absolute lg:left-[4.3%] lg:top-[20.5%] lg:w-[37%] lg:max-w-none">
                        <motion.div
                            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center gap-2 rounded-full bg-lime-300/95 px-4 py-2.5 text-xs font-bold shadow-sm sm:text-sm lg:px-5 lg:py-3"
                        >
                            <ChartNoAxesCombined size={19} />
                            For manufacturers and brands
                        </motion.div>

                        <motion.h1
                            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.85, delay: 0.12, ease }}
                            className="mt-6 max-w-[650px] text-[clamp(36px,4.1vw,64px)] font-extrabold leading-[1.07] tracking-[-0.045em] text-emerald-950"
                        >
                            We take your products from your shelf to every{" "}
                            <span className="relative inline-block whitespace-nowrap text-lime-700">
                                marketplace.
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 300 13"
                                    preserveAspectRatio="none"
                                    className="absolute -bottom-1 left-0 h-2.5 w-full"
                                >
                                    <path
                                        d="M3 9 Q150 -3 296 6"
                                        fill="none"
                                        stroke="#b9ef4c"
                                        strokeWidth="6"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.35 }}
                            className="mt-6 max-w-[480px] text-[15px] leading-7 text-stone-700 sm:text-base lg:max-w-[460px] lg:text-[clamp(15px,1.2vw,19px)]"
                        >
                            iSnap is a growth partner for manufacturers and brands. We launch,
                            manage and grow your business on marketplaces, quick commerce and
                            your own brand store.
                        </motion.p>

                        <motion.div
                            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, delay: 0.5 }}
                            className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4"
                        >
                            <Button
                                asChild
                                size="lg"
                                className="h-12 rounded-full bg-lime-400 px-6 font-bold text-emerald-950 shadow-sm hover:bg-lime-300 sm:px-8"
                            >
                                <Link to="/contact">
                                    Start selling <ArrowRight className="ml-2 size-5" />
                                </Link>
                            </Button>

                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="h-12 rounded-full border-emerald-950/40 bg-white/35 px-5 font-medium text-emerald-950 backdrop-blur-sm hover:bg-white/70 sm:px-7"
                            >
                                <Link to="/#journey">
                                    <PlayCircle className="mr-2 size-5" />
                                    See how it works
                                </Link>
                            </Button>
                        </motion.div>

                        {/* Trust strip: no unverified numerical claims */}
                        <motion.div
                            initial={reducedMotion ? false : { opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.75 }}
                            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-emerald-950/15 pt-5 sm:gap-x-6 lg:mt-12"
                        >
                            <div className="flex items-center gap-2.5">
                                <Handshake size={27} strokeWidth={1.8} />
                                <span className="text-xs font-semibold leading-5 sm:text-sm">
                                    Manufacturer-first
                                    <br />
                                    approach
                                </span>
                            </div>

                            <span className="hidden h-10 w-px bg-emerald-950/20 sm:block" />

                            <div className="flex items-center gap-2.5">
                                <ChartNoAxesCombined size={27} strokeWidth={1.8} />
                                <span className="text-xs font-semibold leading-5 sm:text-sm">
                                    End-to-end
                                    <br />
                                    e-commerce
                                </span>
                            </div>

                            <span className="hidden h-10 w-px bg-emerald-950/20 sm:block" />

                            <div className="flex items-center gap-2.5">
                                <Star size={26} strokeWidth={1.8} />
                                <span className="text-xs font-semibold leading-5 sm:text-sm">
                                    People + technology
                                    <br />
                                    working together
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <HeroTimeline />
                </div>


        </section>

    )
}

export default Hero
