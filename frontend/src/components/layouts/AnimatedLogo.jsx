import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion } from 'framer-motion'
import { useContext } from 'react';
import { ThemeContext } from './ThemeToggle';

let introductionPlayed = false;
const ease = [0.22, 1, 0.36, 1];

const AnimatedLogo = () => {
    const target = useRef(null);
    const mark = useRef(null);      // logo, hidden until the flight starts
    const wordmark = useRef(null);  // animated letters
    const curtain = useRef(null);

    const { theme } = useContext(ThemeContext)

    const [introduced, setIntroduced] = useState(() =>
        !introductionPlayed && !window.matchMedia('(prefers-reduced-motion:reduce)').matches
    );

    useEffect(() => {
        if (!introduced) return;

        let cancelled = false;
        const animations = [];
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        async function playIntroduction() {
            await document.fonts.ready;
            if (cancelled || !target.current || !mark.current || !wordmark.current || !curtain.current) return;
            const img = mark.current;
            const letters = wordmark.current;
            const backdrop = curtain.current;

            // 1. Letters appear (same 0.5s entrance)
            const entrance = animate(letters, { opacity: 1 }, { duration: 0.5, ease });
            animations.push(entrance);
            await entrance;
            if (cancelled || !target.current) return;

            const destination = target.current.getBoundingClientRect();
            const origin = img.getBoundingClientRect();

            // 2. Same timings: flight 1.15s after 0.8s, reveal 0.85s after 0.95s
            const lettersOut = animate(letters, { opacity: 0 }, { duration: 0.35, delay: 0.8, ease });
            const imgIn = animate(img, { opacity: 1 }, { duration: 0.35, delay: 0.8, ease });
            const flight = animate(img, {
                x: destination.left + destination.width / 2 - (origin.left + origin.width / 2),
                y: destination.top + destination.height / 2 - (origin.top + origin.height / 2),
                scale: destination.width / origin.width,
            }, { duration: 1.15, delay: 0.8, ease });
            const reveal = animate(backdrop, { opacity: 0 }, { duration: 0.85, delay: 0.95, ease });
            animations.push(lettersOut, imgIn, flight, reveal);

            await flight;
            if (cancelled) return;
            introductionPlayed = true;
            setIntroduced(false);
            document.body.style.overflow = previousOverflow;
        }

        void playIntroduction();

        return () => {
            cancelled = true;
            animations.forEach((a) => a.stop());
            document.body.style.overflow = previousOverflow;
        };
    }, [introduced]);

    return (
        <>
            <Link
                ref={target}
                to="/"
                aria-label="isnap home"
                className={`inline-flex shrink-0 h-11 w-30 items-center outline outline-0 ${introduced ? "invisible" : "visible"}`}
            >
                < img src={theme === 'dark' ? "src/assets/isnap-logo-light.png" : "src/assets/isnap logo.png"} alt="isnap logo" className="h-16 w-16 object-contain md:h-35 md:w-35" />

            </Link>

            {introduced && (
                <div className="fixed inset-0 z-[100] h-dvh overflow-hidden" data-lenis-prevent aria-hidden="true">
                    <div ref={curtain} className="absolute inset-0 bg-background">
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 1.2, ease }}
                            className="absolute bottom-12 left-6 right-6 h-px origin-left bg-primary md:left-16 md:right-16"
                        />
                    </div>

                    {/* Both layers share the exact same center point */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div
                            ref={wordmark}
                            className="flex whitespace-nowrap font-display text-[64px] font-extrabold leading-none text-foreground opacity-0 sm:text-[112px] lg:text-[160px]"
                        >
                            {Array.from("isnap").map((letter, index) => (
                                <span key={index} className="inline-block overflow-hidden pb-3 pt-3">
                                    <motion.span
                                        className="inline-block"
                                        initial={{ y: "110%" }}
                                        animate={{ y: 0 }}
                                        transition={{ duration: 0.75, delay: index * 0.08, ease }}
                                    >
                                        {letter}
                                    </motion.span>
                                </span>
                            ))}
                            <motion.span
                                className="inline-block py-3 text-lime-500"
                                initial={{ y: -40, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.5, ease }}
                            >
                                .
                            </motion.span>
                        </div>

                        <img
                            ref={mark}
                            src='src/assets/isnap logo.png'
                            alt=""
                            className="absolute inset-0 m-auto h-24 w-24 origin-center object-contain opacity-0 sm:h-32 sm:w-32 lg:h-44 lg:w-44"
                        />
                    </div>
                </div>
            )}
        </>
    )
}

export default AnimatedLogo