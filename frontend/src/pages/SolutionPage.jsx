import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { getSolution, solutions } from "@/lib/solutions-data";


const ease = [0.22, 1, 0.36, 1] ;

export function SolutionHero({ s, label = "Solutions" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-screen items-center overflow-hidden pt-32">
      <div className="pointer-events-none absolute inset-0 grain" />
      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 10, repeat: Infinity }} className="pointer-events-none absolute -right-40 top-20 size-[560px] rounded-full bg-primary/30 blur-[140px]" />
      <motion.div style={{ scale, opacity }} className="relative mx-auto max-w-6xl px-6">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-primary">{label} / {s.name}</motion.p>
        <h1 className="text-5xl font-bold leading-[0.95] md:text-8xl">
          {s.tagline.split(" ").map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pr-[0.25em] align-bottom">
              <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }} className="mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl">{s.intro}</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex gap-4">
          <Link to="/contact" className="rounded-xl bg-primary px-7 py-4 font-bold text-primary-foreground glow transition-transform hover:scale-105">Start Selling →</Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export function SolutionProblem({ s }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-25%"]);
  return (
    <section ref={ref} className="overflow-hidden py-32">
      <motion.p style={{ x }} className="whitespace-nowrap text-[14vw] font-bold leading-none text-foreground/10">{s.name} · {s.name}</motion.p>
      <motion.p initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-20%" }} transition={{ duration: 1, ease }} className="mx-auto -mt-[6vw] max-w-4xl px-6 text-3xl font-semibold leading-snug md:text-5xl">{s.problem}</motion.p>
    </section>
  );
}

export function SolutionSteps({ s }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section ref={ref} className="mx-auto max-w-5xl px-6 py-24">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">How it works</p>
      <h2 className="mb-16 text-4xl font-bold md:text-6xl">Four steps. Zero confusion.</h2>
      <div className="relative pl-10">
        <div className="absolute left-3 top-0 h-full w-px bg-border" />
        <motion.div style={{ height: h }} className="absolute left-3 top-0 w-px bg-primary" />
        {s.steps.map((st, i) => (
          <motion.div key={st.title} initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-25%" }} transition={{ duration: 0.8, ease }} className="relative mb-14">
            <span className="absolute -left-10 top-1 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
            <h3 className="text-2xl font-bold md:text-3xl">{st.title}</h3>
            <p className="mt-2 max-w-xl text-muted-foreground">{st.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function SolutionIncludes({ s }) {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
      <div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">What's included</p>
        <ul className="space-y-3">
          {s.includes.map((it, i) => (
            <motion.li key={it} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-lg">
              <span className="text-primary">✦</span>{it}
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="grid content-start gap-4">
        {s.stats.map((st, i) => (
          <motion.div key={st.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1, ease }} className="rounded-3xl bg-secondary p-8">
            <p className="text-5xl font-bold text-primary">{st.value}</p>
            <p className="mt-1 text-muted-foreground">{st.label}</p>
          </motion.div>
        ))}
        <p className="text-xs text-muted-foreground">Figures are illustrative.</p>
      </div>
    </section>
  );
}

export function SolutionNext({ s }) {
  const others = solutions.filter((o) => o.slug !== s.slug);
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="mb-10 text-3xl font-bold md:text-5xl">Explore other solutions</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((o) => (
          <Link key={o.slug} to={`/solutions/${o.slug}`} className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary">
            <p className="flex justify-between text-lg font-bold">{o.name}<span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></p>
            <p className="mt-2 text-sm text-muted-foreground">{o.tagline}</p>
          </Link>
        ))}
      </div>
      <div className="mt-24 text-center">
        <p className="mb-8 text-4xl font-bold md:text-6xl">Ready for your next chapter?</p>
        <Link to="/contact" className="rounded-2xl bg-primary px-10 py-5 text-lg font-bold text-primary-foreground glow transition-transform hover:scale-110">Start Selling →</Link>
      </div>
    </section>
  );
}

export default function SolutionPage() {
  const { slug } = useParams();
  const solution = getSolution(slug);

  if (!solution) {
    return (
      <>

        <main className="mx-auto max-w-3xl px-6 py-32 text-center">
          <h1 className="text-4xl font-bold">Solution not found</h1>
          <p className="mt-4 text-muted-foreground">That solution may have moved or is no longer available.</p>
          <Link to="/" className="mt-8 inline-block font-semibold text-primary hover:underline">Back to home</Link>
        </main>

      </>
    );
  }

  return (
    <>

      <main>
        <SolutionHero s={solution} />
        <SolutionProblem s={solution} />
        <SolutionSteps s={solution} />
        <SolutionIncludes s={solution} />
        <SolutionNext s={solution} />
      </main>

    </>
  );
}
