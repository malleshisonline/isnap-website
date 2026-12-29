import { useState } from "react";
import { MotionConfig, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { logos } from "@/components/layouts/Marquee";
import { MarketplaceExplorer, MarketplacesCta } from "@/components/layouts/MarketPlaces";
import { useBlogPage } from "@/lib/use-blog-page";
import photo from "@/assets/product-categories.webp";

const ease = [0.22, 1, 0.36, 1] ;

const regionOf = {
  Amazon: "India", Flipkart: "India", Myntra: "India", Nykaa: "India", TataCLiQ: "India", Ajio: "India",
  FirstCry: "India", Meesho: "India", JioMart: "India",
  Blinkit: "Quick commerce", Zepto: "Quick commerce", Instamart: "Quick commerce",
  Walmart: "Global", Etsy: "Global", CDiscount: "Global", Otto: "Global", Zalando: "Global",
  Allegro: "Global", Bol: "Global", Ebay: "Global",
};
const filters = ["All", "India", "Quick commerce", "Global"];
const stats = [
  { value: "20+", label: "marketplaces" },
  { value: "15+", label: "specialised categories" },
  { value: "1", label: "account manager" },
];

function HeroPhoto() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 140, damping: 18 });
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 140, damping: 18 });
  const move = (e) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const chips = logos.slice(0, 4);
  const spots = ["-left-6 top-10", "right-4 top-24", "-left-4 bottom-16", "right-6 -bottom-6"];
  return (
    <div className="[perspective:1400px]" onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
        <img src={photo} alt="Products ready for marketplace shelves" className="h-[26rem] w-full rounded-[2.5rem] border-2 border-card object-cover shadow-2xl md:h-[32rem]" />
        {chips.map((l, i) => (
          <motion.div
            key={l.name}
            style={{ z: 60 + i * 10 }}
            animate={reduce ? {} : { y: [0, -10, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute ${spots[i]} grid h-14 w-32 place-items-center rounded-2xl border border-border bg-card px-4 shadow-xl`}
          >
            <img src={l.asset} alt={l.name} className="max-h-7 max-w-full object-contain" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function MarketplacesPage() {
  useBlogPage(
    "Marketplaces | iSnap",
    "See the Indian, quick commerce and global marketplaces where iSnap helps brands and manufacturers launch and grow.",
  );
  const [filter, setFilter] = useState("All");
  const shown = logos.filter((l) => filter === "All" || regionOf[l.name] === filter);
  return (
    <MotionConfig reducedMotion="user">

      <main className="overflow-hidden">
        <section className="relative px-5 pb-10 pt-10 sm:px-6 lg:pt-14">
          <div className="pointer-events-none absolute -left-40 top-0 size-[520px] rounded-full bg-primary/15 blur-[140px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-xs font-semibold uppercase tracking-[0.3em] text-link">
                Marketplaces
              </motion.p>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease }} className="mt-5 font-display text-5xl font-semibold leading-[1.02] md:text-7xl">
                Every shelf. <span className="text-link">Every screen.</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-6 max-w-md text-lg text-muted-foreground">
                One team to launch and grow your brand in India and abroad.
              </motion.p>
              <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
                {stats.map((s, i) => (
                  <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="rounded-2xl border border-border bg-card p-4">
                    <p className="font-display text-3xl font-bold text-link">{s.value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <HeroPhoto />
          </div>
        </section>

        <section aria-labelledby="network-title" className="px-5 py-10 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-link">Platform coverage</p>
                <h2 id="network-title" className="mt-3 font-display text-4xl font-semibold md:text-5xl">Find the right channels for your brand</h2>
              </div>
              <div role="group" aria-label="Filter marketplaces" className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <ul key={filter} className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {shown.map((l, i) => (
                <motion.li key={l.name} initial={{ opacity: 0, y: 30, rotateX: 25 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6, delay: (i % 5) * 0.06, ease }} className="[perspective:900px]">
                  <motion.div whileHover={{ y: -8, rotateX: 8, rotateY: -8 }} className="group flex h-32 flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-xl">
                    <img src={l.asset} alt="" loading="lazy" className="marketplace-logo max-h-9 max-w-[75%] object-contain" />
                    <span className="text-xs font-semibold text-muted-foreground">{l.name} · {regionOf[l.name]}</span>
                  </motion.div>
                </motion.li>
              ))}
            </ul>
            <Link to="/contact" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-link hover:underline">
              Don't see your channel? Ask us <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>

        <MarketplaceExplorer />
        <MarketplacesCta />
      </main>

    </MotionConfig>
  );
}
