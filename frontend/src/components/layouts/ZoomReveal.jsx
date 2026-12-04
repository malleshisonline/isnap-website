import { useRef } from 'react';
import { useScroll,motion,useTransform } from 'framer-motion';

const ZoomReveal = () => {
    const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 0.9], [0.72, 1, 7]);
  const textOpacity = useTransform(scrollYProgress, [0.65, 0.86], [1, 0]);
  const clip = useTransform(scrollYProgress, [0.18, 0.7], ["circle(0% at 50% 50%)", "circle(75% at 50% 50%)"]);
  const innerScale = useTransform(scrollYProgress, [0.18, 0.8], [1.25, 1]);
  const wordsY = useTransform(scrollYProgress, [0.3, 0.65], [50, 0]);
  const wordsOpacity = useTransform(scrollYProgress, [0.3, 0.55], [0, 1]);

  return (
     <>
    <section className="hidden bg-lime px-6 py-24 text-lime-foreground motion-reduce:block"><p className="mx-auto max-w-5xl text-center font-display text-4xl font-semibold md:text-6xl">One partner from your first listing to every repeat order.</p></section>
    <section ref={ref} className="relative min-h-[105svh] overflow-hidden motion-reduce:hidden" aria-label="From one shop to every screen">
      <motion.div style={{ scale, opacity: textOpacity }} className="absolute inset-0 grid place-items-center">
        <h2 className="whitespace-nowrap text-center font-display text-[13vw] font-bold leading-none">sell online</h2>
      </motion.div>
      <motion.div style={{ clipPath: clip }} className="absolute inset-0 bg-lime text-lime-foreground">
        <motion.div style={{ scale: innerScale }} className="grid h-full place-items-center px-6">
          <motion.div style={{ y: wordsY, opacity: wordsOpacity }} className="max-w-5xl text-center">
            <p className="text-sm font-semibold">From one shop to every screen</p>
            <p className="mt-6 font-display text-4xl font-semibold leading-tight md:text-7xl">One partner from your first listing to every repeat order.</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
    </>

  )
}

export default ZoomReveal
