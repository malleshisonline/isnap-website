import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] ;

export const slugOf = (m) => m.name.toLowerCase();

/** Shape a marketplace into the shared service-page layout. */
export function marketplaceAsPage(m) {
  return {
    slug: slugOf(m),
    name: m.name,
    tagline: `Launch, list and grow on ${m.name}.`,
    intro: m.blurb,
    problem: m.problem,
    steps: [
      { title: "Audit & plan", text: `We review your catalogue, margins and fit for ${m.name}.` },
      { title: "Account setup", text: "Registration, compliance and approvals handled end to end." },
      { title: "Catalogue live", text: "Optimised listings, images and pricing go live." },
      { title: "Grow & report", text: "Ads, stock and weekly reports to keep sales climbing." },
    ],
    includes: m.helps,
    stats: [
      { value: m.stat, label: m.statLabel },
      { value: "1", label: "dedicated account manager" },
    ],
  };
}

/** Illustrative content — replace figures with isnap's real numbers before launch. */
export const marketplaces = [
  {
    name: "Amazon",
    tag: "India's largest marketplace",
    blurb: "Full Seller Central management — from registration to A+ content and ads that pay back.",
    helps: ["Account setup & category approval", "FBA / FBM fulfilment planning", "A+ content & sponsored ads"],
    stat: "40Cr+",
    statLabel: "monthly shoppers reached",
    problem: "Gated categories, brand registry and ad costs make Amazon hard to crack without a playbook.",
  },
  {
    name: "Flipkart",
    tag: "The value-commerce giant",
    blurb: "Launch, list and win the buy box — with event readiness for Big Billion Days and beyond.",
    helps: ["Seller onboarding & rate cards", "Smart Fulfilment planning", "Event & deal calendar management"],
    stat: "50Cr+",
    statLabel: "registered customers",
    problem: "Winning the buy box and surviving sale events takes pricing discipline most sellers lack.",
  },
  {
    name: "Meesho",
    tag: "Zero-commission scale",
    blurb: "Price-led growth for Bharat's buyers — catalogues built for volume, not vanity.",
    helps: ["Bulk catalogue uploads", "Pricing & margin strategy", "Returns & RTO reduction"],
    stat: "0%",
    statLabel: "commission model",
    problem: "Thin margins and high returns punish anyone who lists without a price-led strategy.",
  },
  {
    name: "JioMart",
    tag: "Grocery & daily essentials",
    blurb: "Get your staples onto India's fastest-growing grocery shelves, online and ONDC-ready.",
    helps: ["Vendor registration & GST mapping", "Assortment & replenishment planning", "ONDC integration support"],
    stat: "19k+",
    statLabel: "pin codes served",
    problem: "Grocery vendor onboarding, GST mapping and replenishment trip up new brands.",
  },
  {
    name: "Myntra",
    tag: "Fashion & lifestyle",
    blurb: "Brand stores, shoots and event calendars for labels that want to look the part.",
    helps: ["Brand onboarding & store setup", "Catalogue shoots & styling", "EORS & event participation"],
    stat: "4x",
    statLabel: "event-season sales lift",
    problem: "Fashion shoppers judge in seconds — weak shoots and stores lose the sale.",
  },
  {
    name: "Blinkit",
    tag: "10-minute commerce",
    blurb: "Dark-store placement and availability mapping so your product is always 10 minutes away.",
    helps: ["City & dark-store selection", "Fill-rate & availability tracking", "Quick-commerce ads"],
    stat: "10min",
    statLabel: "delivery promise",
    problem: "If you're out of stock in the nearest dark store, you simply don't exist.",
  },
  {
    name: "Zepto",
    tag: "Quick-commerce growth",
    blurb: "Launch fast, stay in stock, and grow share in the baskets of impulse buyers.",
    helps: ["Listing & category placement", "Demand forecasting", "Promo & sampling campaigns"],
    stat: "48h",
    statLabel: "to first live listing",
    problem: "Quick-commerce rewards speed: slow listings and stock-outs hand share to rivals.",
  },
  {
    name: "International",
    tag: "Beyond borders",
    blurb: "Take your catalogue global — Amazon Global, Etsy and eBay, with compliance handled.",
    helps: ["Export documentation & compliance", "Global marketplace setup", "Cross-border logistics"],
    stat: "18+",
    statLabel: "countries reachable",
    problem: "Export paperwork, compliance and logistics stop most brands at the border.",
  },
];

export function MarketplacesHero() {
  const words = ["Every", "shelf.", "Every", "screen."];
  return (
    <section className="relative overflow-hidden pt-40 pb-24">
      <div className="pointer-events-none absolute inset-0 grain" />
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="pointer-events-none absolute -left-40 top-10 size-[550px] rounded-full bg-primary/25 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xs font-semibold uppercase tracking-[0.3em] text-primary"
        >
          Marketplaces
        </motion.p>
        <h1 className="mt-6 text-5xl font-semibold leading-[1.02] md:text-7xl lg:text-8xl">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-2 align-top">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.35 + i * 0.1, ease }}
                className={`inline-block ${i >= 2 ? "text-primary" : ""}`}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 max-w-xl text-lg text-muted-foreground"
        >
          Eight channels. One team. Scroll to walk through every marketplace we launch, list and grow your products on.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-14 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground"
        >
          Scroll to explore ↓
        </motion.p>
      </div>
    </section>
  );
}

/** Pinned cinematic explorer: scroll (or click) to move through each marketplace. */
export function MarketplaceExplorer() {
  const ref = useRef(null);
  const n = marketplaces.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setActive(Math.min(n - 1, Math.floor(v * n)));
    });
    return unsub;
  }, [scrollYProgress, n]);

  const jump = (i) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const per = (el.offsetHeight - window.innerHeight) / n;
    window.scrollTo({ top: top + per * (i + 0.5), behavior: "smooth" });
  };

  const m = marketplaces[active];
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative" style={{ height: `${n * 70}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* giant background name */}
        <AnimatePresence mode="popLayout">
          <motion.span
            key={m.name}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -60 }}
            transition={{ duration: 0.6, ease }}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[18vw] font-extrabold leading-none text-outline"
          >
            {m.name}
          </motion.span>
        </AnimatePresence>

        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-[1fr_1.2fr] md:items-center">
          {/* clickable list */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Where we sell</p>
            <ul className="mt-6 space-y-1">
              {marketplaces.map((mk, i) => (
                <li key={mk.name}>
                  <button
                    onClick={() => jump(i)}

                    className={`group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-all duration-300 ${
                      i === active ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className={`font-display text-xs ${i === active ? "text-primary" : "opacity-40"}`}>
                        0{i + 1}
                      </span>
                      <span className={`font-display text-xl font-semibold md:text-2xl ${i === active ? "" : "opacity-70"}`}>
                        {mk.name}
                      </span>
                    </span>
                    <span
                      className={`transition-all duration-300 ${
                        i === active ? "translate-x-0 text-primary opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                    >
                      ↗
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {/* progress bar */}
            <div className="mt-6 h-px w-full bg-border">
              <motion.div style={{ width: progress }} className="h-px bg-primary" />
            </div>
          </div>

          {/* detail card */}
          <div className="relative min-h-[380px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 40, rotateX: 8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease }}
                className="rounded-3xl border border-border bg-card/90 p-8 backdrop-blur md:p-10"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{m.tag}</p>
                <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">{m.name}</h2>
                <p className="mt-4 text-muted-foreground">{m.blurb}</p>
                <ul className="mt-6 space-y-3">
                  {m.helps.map((h, i) => (
                    <motion.li
                      key={h}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.08 }}
                      className="flex items-center gap-3 rounded-xl bg-secondary px-4 py-3 text-sm"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                      {h}
                    </motion.li>
                  ))}
                </ul>
                <Link to={`/marketplaces/${slugOf(m)}`} className="mt-6 inline-block text-sm font-bold text-primary hover:underline">Explore {m.name} →</Link>
                <div className="mt-8 flex items-end gap-3 border-t border-border pt-6">
                  <span className="font-display text-5xl font-extrabold text-primary">{m.stat}</span>
                  <span className="pb-1 text-sm text-muted-foreground">{m.statLabel}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MarketplacesCta() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["-25%", "0%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["25%", "0%"]);
  return (
    <section ref={ref} className="overflow-hidden py-32">
      <motion.p style={{ x: x1 }} className="whitespace-nowrap text-center font-display text-[10vw] font-extrabold leading-none">
        One team for
      </motion.p>
      <motion.p style={{ x: x2 }} className="whitespace-nowrap text-center font-display text-[10vw] font-extrabold leading-none text-primary">
        your next chapter.
      </motion.p>
      <div className="mx-auto mt-14 max-w-md rounded-3xl border border-border bg-card p-8 text-center">
        <p className="text-muted-foreground">Not sure where to start? Tell us about your products and goals — we'll pick the right channels together.</p>
        <a href="/contact" className="mt-6 inline-block rounded-xl bg-primary px-8 py-4 font-bold text-primary-foreground glow transition-transform hover:scale-105">
          Start Selling →
        </a>
      </div>
      <footer className="mx-auto mt-28 flex max-w-7xl flex-wrap justify-between gap-4 border-t border-border px-6 pt-8 text-sm text-muted-foreground">
        <a href="/" className="font-display font-bold text-foreground">isnap.</a>
        <span>© 2026 isnap · Privacy · Terms</span>
      </footer>
    </section>
  );
}
