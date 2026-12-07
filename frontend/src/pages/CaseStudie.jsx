import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowDown, ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: "harvest-table",
    brand: "Harvest Table",
    category: "Food & Beverage",
    marketplaces: ["Amazon", "Flipkart", "Blinkit"],
    services: ["Marketplace launch", "Catalogue & listing", "Quick-commerce growth"],
    summary: "A regional pantry brand needed a repeatable way to launch its staples across marketplaces and quick-commerce channels.",
    result: "Illustrative outcome: 3 channels launched",
    initials: "HT",
    colors: "from-lime-200 via-emerald-100 to-amber-100",
    accent: "text-emerald-800",
  },
  {
    id: "nira-glow",
    brand: "Nira Glow",
    category: "Beauty & Personal Care",
    marketplaces: ["Amazon", "Myntra", "Meesho"],
    services: ["Marketplace launch", "Catalogue & listing", "Photo & video"],
    summary: "A growing skincare range needed a consistent catalogue and stronger product storytelling across channels.",
    result: "Illustrative outcome: 24 listings refreshed",
    initials: "NG",
    colors: "from-rose-200 via-pink-100 to-orange-100",
    accent: "text-rose-800",
  },
  {
    id: "copper-and-clay",
    brand: "Copper & Clay",
    category: "Home & Living",
    marketplaces: ["Amazon", "Etsy", "Flipkart"],
    services: ["Marketplace launch", "Catalogue & listing", "Digital marketing"],
    summary: "A handcrafted homeware studio wanted to take its distinctive collection from a single storefront to new audiences.",
    result: "Illustrative outcome: 3 sales channels added",
    initials: "CC",
    colors: "from-orange-200 via-amber-100 to-stone-100",
    accent: "text-orange-900",
  },
  {
    id: "little-trails",
    brand: "Little Trails",
    category: "Fashion & Accessories",
    marketplaces: ["Myntra", "Meesho", "Flipkart"],
    services: ["Catalogue & listing", "Marketplace operations", "Photo & video"],
    summary: "A kidswear label needed better-organized product data and a smoother operating rhythm across fashion marketplaces.",
    result: "Illustrative outcome: 120 SKUs organized",
    initials: "LT",
    colors: "from-sky-200 via-cyan-100 to-lime-100",
    accent: "text-sky-800",
  },
  {
    id: "wellnest",
    brand: "Wellnest",
    category: "Health & Wellness",
    marketplaces: ["Amazon", "JioMart", "Blinkit"],
    services: ["Marketplace launch", "Quick-commerce growth", "Marketplace operations"],
    summary: "A wellness essentials company set out to make its everyday products easier to discover and replenish online.",
    result: "Illustrative outcome: 3 channels launched",
    initials: "W",
    colors: "from-teal-200 via-emerald-100 to-lime-100",
    accent: "text-teal-800",
  },
  {
    id: "northstar-audio",
    brand: "Northstar Audio",
    category: "Electronics",
    marketplaces: ["Amazon", "Flipkart", "Tata CLiQ"],
    services: ["Catalogue & listing", "Digital marketing", "Marketplace operations"],
    summary: "An emerging audio brand needed clearer product pages and coordinated campaign support across key electronics channels.",
    result: "Illustrative outcome: 18 product pages improved",
    initials: "NA",
    colors: "from-indigo-200 via-violet-100 to-slate-100",
    accent: "text-indigo-800",
  },
  {
    id: "earth-and-root",
    brand: "Earth & Root",
    category: "Food & Beverage",
    marketplaces: ["Amazon", "Meesho", "Zepto"],
    services: ["Marketplace launch", "Quick-commerce growth", "Digital marketing"],
    summary: "A better-for-you food startup wanted to expand its digital shelf while keeping its product range easy to navigate.",
    result: "Illustrative outcome: 2 new channel types",
    initials: "ER",
    colors: "from-yellow-200 via-lime-100 to-emerald-100",
    accent: "text-lime-900",
  },
  {
    id: "form-and-field",
    brand: "Form & Field",
    category: "Home & Living",
    marketplaces: ["Amazon", "Etsy", "Myntra"],
    services: ["Catalogue & listing", "Photo & video", "Marketplace operations"],
    summary: "A design-led decor label needed a polished catalogue and a more reliable process for managing orders across channels.",
    result: "Illustrative outcome: 40 product stories created",
    initials: "FF",
    colors: "from-stone-200 via-amber-100 to-rose-100",
    accent: "text-stone-800",
  },
  {
    id: "daily-kind",
    brand: "Daily Kind",
    category: "Beauty & Personal Care",
    marketplaces: ["Amazon", "Blinkit", "Zepto"],
    services: ["Quick-commerce growth", "Digital marketing", "Marketplace operations"],
    summary: "A personal care essentials brand planned its move from marketplace discovery into fast local replenishment.",
    result: "Illustrative outcome: 3 channel campaigns planned",
    initials: "DK",
    colors: "from-fuchsia-200 via-pink-100 to-lime-100",
    accent: "text-fuchsia-800",
  },
];

const marketplaceOptions = [...new Set(projects.flatMap((project) => project.marketplaces))].sort();
const serviceOptions = [...new Set(projects.flatMap((project) => project.services))].sort();
const categoryOptions = [...new Set(projects.map((project) => project.category))].sort();

const initialFilters = {
  marketplace: "",
  service: "",
  category: "",
  search: "",
};

function FilterSelect({ id, label, value, options, onChange }) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-2 block text-sm font-semibold text-foreground">{label}</span>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none transition focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
      >
        <option value="">All {label.toLowerCase()}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.25, delay: (index % 3) * 0.04 }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className={`relative flex min-h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${project.colors}`}>
        <div aria-hidden="true" className="absolute -right-10 -top-14 size-48 rounded-full border-[24px] border-white/25" />
        <div aria-hidden="true" className="absolute -bottom-16 -left-8 size-44 rounded-full border-[20px] border-white/25" />
        <span className={`relative grid size-24 place-items-center rounded-[2rem] border border-white/70 bg-white/70 font-display text-3xl font-extrabold shadow-lg backdrop-blur ${project.accent}`}>
          {project.initials}
        </span>
        <span className="absolute left-5 top-5 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur">
          {project.category}
        </span>

      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight">{project.brand}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.summary}</p>


        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Marketplaces</h4>
          <ul className="mt-2 flex flex-wrap gap-2" aria-label={`${project.brand} marketplaces`}>
            {project.marketplaces.map((marketplace) => (
              <li key={marketplace} className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">{marketplace}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Services provided</h4>
          <ul className="mt-2 flex flex-wrap gap-2">
            {project.services.map((service) => (
              <li key={service} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-link">{service}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

export default function CaseStudie() {
  const [filters, setFilters] = useState(initialFilters);
  const hasActiveFilters = Object.values(filters).some(Boolean);
  const visibleProjects = projects.filter((project) => {
    const search = filters.search.trim().toLowerCase();
    const matchesSearch = !search || [
      project.brand,
      project.category,
      project.summary,
      ...project.marketplaces,
      ...project.services,
    ].some((value) => value.toLowerCase().includes(search));

    return matchesSearch
      && (!filters.marketplace || project.marketplaces.includes(filters.marketplace))
      && (!filters.service || project.services.includes(filters.service))
      && (!filters.category || project.category === filters.category);
  });

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden">
        <section className="relative px-5 pb-12 pt-12 sm:px-6 sm:pb-16 lg:pt-16" aria-labelledby="case-studies-title">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-20 size-[34rem] rounded-full bg-primary/10 blur-[120px]" />
          <div className="relative mx-auto max-w-7xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-link">Case studies</p>
              <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <h1 id="case-studies-title" className="max-w-4xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                    From first listing to <span className="text-link">lasting growth.</span>
                  </h1>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                    Explore how a focused team can help brands launch, improve their catalogue, and grow across marketplaces.
                  </p>
                </div>
              </div>

              <a href="#project-library" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-link hover:underline">
                Browse projects <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </motion.div>
          </div>
        </section>

        <section id="project-library" className="border-y border-border bg-secondary/50 px-5 py-12 sm:px-6 sm:py-16" aria-labelledby="project-library-title">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-link">Project library</p>
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <h2 id="project-library-title" className="font-display text-3xl font-bold sm:text-4xl">Find the right example</h2>
                  <p className="mt-2 text-sm text-muted-foreground">Combine filters to narrow projects by channel, service, and product category.</p>
                </div>
                {hasActiveFilters && (
                  <button type="button" onClick={() => setFilters(initialFilters)} className="w-fit text-sm font-semibold text-link underline-offset-4 hover:underline">
                    Clear all filters
                  </button>
                )}
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-2 text-sm font-bold">
                <SlidersHorizontal aria-hidden="true" className="size-4 text-link" />
                Filter projects
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <FilterSelect id="filter-marketplace" label="Marketplace" value={filters.marketplace} options={marketplaceOptions} onChange={(value) => updateFilter("marketplace", value)} />
                <FilterSelect id="filter-service" label="Service" value={filters.service} options={serviceOptions} onChange={(value) => updateFilter("service", value)} />
                <FilterSelect id="filter-category" label="Category" value={filters.category} options={categoryOptions} onChange={(value) => updateFilter("category", value)} />
                <label htmlFor="filter-search" className="block">
                  <span className="mb-2 block text-sm font-semibold text-foreground">Search</span>
                  <span className="relative block">
                    <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <input id="filter-search" type="search" value={filters.search} onChange={(event) => updateFilter("search", event.target.value)} placeholder="Brand, channel, service..." className="h-12 w-full rounded-xl border border-border bg-background pl-10 pr-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30" />
                  </span>
                </label>
              </div>
            </div>

            <p className="mt-8 text-sm text-muted-foreground" role="status" aria-live="polite">
              Showing <span className="font-semibold text-foreground">{visibleProjects.length}</span> of {projects.length} projects
            </p>

            {visibleProjects.length > 0 ? (
              <motion.div layout className="mt-5 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
                {visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
              </motion.div>
            ) : (
              <div className="mt-5 rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
                <h3 className="font-display text-2xl font-bold">No matching projects</h3>
                <p className="mt-2 text-sm text-muted-foreground">Try a different search or clear a filter to see more examples.</p>
                <button type="button" onClick={() => setFilters(initialFilters)} className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="px-5 py-16 sm:px-6 lg:py-24" aria-labelledby="case-study-cta-title">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 rounded-[2rem] bg-ink px-7 py-10 text-ink-foreground sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14">
            <div>
              <p className="text-sm font-semibold text-lime">Your next chapter</p>
              <h2 id="case-study-cta-title" className="mt-3 max-w-2xl font-display text-3xl font-bold sm:text-4xl">Your brand has its own growth story.</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-ink-foreground/75">Tell us what you sell and where you want to grow. We’ll help map out a practical next step.</p>
            </div>
            <Link to="/contact" className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-lime px-6 py-3 font-bold text-lime-foreground transition-transform hover:scale-[1.03]">
              Talk to our team <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
