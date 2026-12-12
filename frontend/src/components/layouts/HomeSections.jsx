import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Camera,
  Check,
  ChevronDown,
  Globe2,
  Handshake,
  Headphones,
  HeartPulse,
  House,
  Layers3,
  Mail,
  MapPin,
  Megaphone,
  PackageCheck,
  Rocket,
  Search,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  UserRoundCheck,
  UsersRound,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import productStudio from "@/assets/product-studio.jpg";
import globalFulfilment from "@/assets/global-fulfilment.jpg";
import accountManager from "@/assets/account-manager.jpg";
import productCategories from "@/assets/product-categories.jpg";
import mapAsset from "@/assets/map.jpg";

const ease = [0.22, 1, 0.36, 1];

function Tilt({ children, className = "" }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 20 });

  const move = (event) => {
    if (reduce) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left) / bounds.width - 0.5);
    y.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className={className} style={{ perspective: 1200 }} onPointerMove={move} onPointerLeave={reset}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, light = false, id }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease }}
    >
      <p className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-lime" : "text-link"}`}>{eyebrow}</p>
      <h2 id={id} className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </motion.div>
  );
}

const services = [
  { title: "AI-powered onboarding", short: "One setup. Every channel.", icon: Sparkles },
  { title: "Marketplace management", short: "Listings, stock and sales.", icon: ShoppingBag },
  { title: "Quick commerce", short: "Ready for instant demand.", icon: Zap },
  { title: "Global eCommerce", short: "Six regions. One partner.", icon: Globe2 },
  { title: "Brand store & D2C", short: "Your store. Your customer.", icon: Store },
  { title: "SEO & GEO", short: "Found in search and AI.", icon: Search },
  { title: "Digital growth & PPC", short: "Campaigns built to convert.", icon: Megaphone },
  { title: "Photography & content", short: "Products worth clicking.", icon: Camera },
  { title: "Logistics & fulfilment", short: "From shelf to doorstep.", icon: Truck },
  { title: "CRM & customer support", short: "Every query looked after.", icon: Headphones },
  { title: "Key account management", short: "One expert owns your growth.", icon: UserRoundCheck },
  { title: "B2B & export growth", short: "New buyers beyond borders.", icon: Boxes },
];

export function ServicesShowcase() {
  const [active, setActive] = useState(7);
  const selected = services[active] ?? services[0];
  const SelectedIcon = selected.icon;

  return (
    <MotionConfig reducedMotion="user">
      <section id="solutions" className="overflow-hidden px-5 py-20 sm:px-6 lg:py-28" aria-labelledby="services-title">
        <div className="mx-auto max-w-[90rem]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="services-title" eyebrow="One team. Every capability." title="Everything your brand needs to grow." />
            <p className="max-w-xs text-sm leading-6 text-muted-foreground">Choose a service to explore the studio.</p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <Tilt className="h-[28rem] lg:h-[38rem]">
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-secondary shadow-2xl">
                <motion.img
                  src={productStudio}
                  alt="A styled collection of products in the iSnap content studio"
                  className="absolute inset-0 h-full w-full object-cover"
                  animate={{ scale: [1, 1.055, 1] }}
                  transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/5 to-transparent" />
                <motion.div
                  className="absolute left-6 top-6 grid size-16 place-items-center rounded-2xl bg-lime text-lime-foreground shadow-xl sm:left-8 sm:top-8"
                  style={{ transform: "translateZ(50px)" }}
                  animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <SelectedIcon className="size-8" aria-hidden="true" />
                </motion.div>
                <div className="absolute inset-x-0 bottom-0 p-7 text-ink-foreground sm:p-10" style={{ transform: "translateZ(35px)" }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selected.title}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-sm font-semibold text-lime">{selected.short}</p>
                      <h3 className="mt-2 max-w-md font-display text-3xl font-bold sm:text-4xl">{selected.title}</h3>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </Tilt>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {services.map((service, index) => {
                const Icon = service.icon;
                const isActive = index === active;
                return (
                  <motion.button
                    key={service.title}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(index)}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.035, duration: 0.45 }}
                    className={`group flex min-h-16 items-center gap-3 rounded-xl border px-4 py-1  sm:py-3 text-left transition-colors ${
                      isActive ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"
                    }`}
                  >
                    <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${isActive ? "bg-lime text-lime-foreground" : "bg-secondary text-link"}`}>
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold leading-tight">{service.title}</span>
                    <ArrowRight className={`ml-auto size-4 shrink-0 transition-transform group-hover:translate-x-1 ${isActive ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

const regions = ["India", "North America", "Europe & UK", "Middle East", "Asia-Pacific", "Latin America"];

export function GlobalReach() {

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="global-markets"
        className="bg-ink px-5 py-14 text-ink-foreground sm:px-6 sm:py-20 lg:py-28"
        aria-labelledby="global-title"
      >
        <div className="mx-auto grid max-w-[90rem] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12">

          {/* CONTENT */}
          <div>
            <SectionHeading
              id="global-title"
              eyebrow="Global markets"
              title="Made here. Sold everywhere."
              light
            />

            {/* REGIONS */}
            <div className="mt-7 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
              {regions.map((region, index) => (
                <motion.span
                  key={region}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-full border border-ink-foreground/25 px-3.5 py-2.5 text-xs font-semibold sm:px-4 sm:text-sm"
                >
                  {region}
                </motion.span>
              ))}
            </div>

            {/* CTA */}
            <Button
              asChild
              className="mt-8 w-full bg-lime font-bold text-lime-foreground hover:bg-lime/85 sm:w-auto"
            >
              <Link to="/marketplaces">
                Explore marketplaces
                <ArrowRight aria-hidden="true" className="ml-2" />
              </Link>
            </Button>
          </div>

          {/* IMAGE */}
          <Tilt className="relative h-[25rem] w-full sm:h-[34rem] lg:h-[36rem]">
            <div className="relative h-full overflow-hidden rounded-[1.75rem] border border-ink-foreground/15 sm:rounded-[2rem]">

              <motion.img
                src={globalFulfilment}
                alt="iSnap fulfilment specialists preparing products for delivery"
                style={{ scale: 1.12 }}
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/20" />

              {/* GLOBAL REGIONS BADGE */}
              <div
                className="absolute bottom-4 left-4 rounded-2xl bg-background/95 p-4 text-foreground shadow-lg backdrop-blur-md sm:bottom-8 sm:left-8 sm:p-5"
                style={{ transform: "translateZ(45px)" }}
              >
                <p className="font-display text-4xl font-bold text-link sm:text-5xl">
                  6
                </p>
                <p className="mt-1 text-xs font-semibold sm:text-sm">
                  global regions
                </p>
              </div>

              {/* GLOBAL MAP */}
              <div
                className="globe-sphere absolute -right-8 -top-8 size-40 overflow-hidden rounded-full border border-lime/60 sm:-right-10 sm:-top-10 sm:size-72"
                style={{ transform: "translateZ(65px)" }}
                aria-hidden="true"
              >
                <motion.div
                  className="flex h-full w-[200%]"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <img
                    src={mapAsset}
                    alt=""
                    className="h-full w-1/2 max-w-none object-cover opacity-70"
                  />
                  <img
                    src={mapAsset}
                    alt=""
                    className="h-full w-1/2 max-w-none object-cover opacity-70"
                  />
                </motion.div>
              </div>
            </div>
          </Tilt>
        </div>
      </section>
    </MotionConfig>
  );
}




const managerActions = [
  { label: "Plan", detail: "Markets & categories", icon: Rocket },
  { label: "Operate", detail: "Orders & inventory", icon: PackageCheck },
  { label: "Analyse", detail: "Margins & growth", icon: BarChart3 },
  { label: "Support", detail: "One point of contact", icon: Headphones },
];

export function AccountManager() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="account-management" className="bg-secondary px-5 py-20 sm:px-6 lg:py-28" aria-labelledby="manager-title">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <Tilt className="relative mx-auto w-full max-w-lg">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
              <img src={accountManager} alt="A dedicated iSnap account manager at her desk" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
              <motion.div
                className="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl bg-background/90 p-4 backdrop-blur-md"
                style={{ transform: "translateZ(45px)" }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="grid size-11 place-items-center rounded-full bg-lime text-lime-foreground"><Check className="size-5" aria-hidden="true" /></span>
                <div><p className="font-display font-bold">Your growth, owned.</p><p className="text-xs text-muted-foreground">One expert across every vertical.</p></div>
              </motion.div>
            </div>
          </Tilt>

          <div>
            <SectionHeading id="manager-title" eyebrow="Key account management" title="One expert. One clear next move." />
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {managerActions.map(({ label, detail, icon: Icon }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <Icon className="size-4 sm:size-6 text-link" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg sm:text-xl font-bold">{label}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                </motion.div>
              ))}
            </div>
            <Button asChild size="lg" className="mt-8 bg-lime font-bold text-lime-foreground hover:bg-lime/85">
              <a href="mailto:support@isnap.in?subject=Meet%20my%20iSnap%20account%20manager">Meet your account manager <ArrowRight aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

const categoryGroups = [
  { name: "Fashion & lifestyle", icon: Shirt, items: "Apparel · Footwear · Jewellery · Bags" },
  { name: "Beauty & wellness", icon: HeartPulse, items: "Beauty · Health · Pharma · Ayurveda" },
  { name: "Food & grocery", icon: ShoppingBag, items: "FMCG · Organic · Food & beverages" },
  { name: "Home & living", icon: House, items: "Kitchen · Furniture · Décor · Garden" },
  { name: "Tech & appliances", icon: Zap, items: "Mobiles · Computers · Electronics" },
  { name: "Family & play", icon: UsersRound, items: "Baby · Kids · Toys · Sports · Pets" },
  { name: "Business & industry", icon: Boxes, items: "Industrial · Office · Automotive" },
  { name: "Craft & culture", icon: Sparkles, items: "Handloom · Art · Music · Gifts" },
];

export function CategoryShowcase() {
  const [expanded, setExpanded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <section id="categories" className="px-5 py-20 sm:px-6 lg:py-28" aria-labelledby="categories-title">
        <div className="mx-auto max-w-[90rem]">
          <SectionHeading id="categories-title" eyebrow="30+ categories" title="Whatever you make. There’s a market." />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Tilt className="h-[28rem] lg:h-[38rem]">
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-ink">
                <motion.img
                  src={productCategories}
                  alt="Fashion, beauty, food, home and technology products arranged together"
                  initial={{ scale: 1.12 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease }}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-7 left-7 right-7 text-ink-foreground sm:bottom-10 sm:left-10" style={{ transform: "translateZ(45px)" }}>
                  <p className="font-display text-3xl font-bold sm:text-4xl">Every category.<br />Every country.</p>
                  <p className="mt-2 text-sm text-ink-foreground/75">Approvals and listings, handled.</p>
                </div>
              </div>
            </Tilt>
            <div className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {categoryGroups.map(({ name, items, icon: Icon }, index) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-lime/45 text-link"><Icon className="size-5" aria-hidden="true" /></span>
                  <h3 className="mt-4 font-display text-lg font-bold leading-tight">{name}</h3>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden text-xs leading-5 text-muted-foreground">
                        <span className="block pt-2">{items}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
          <Button variant="outline" className="mt-6" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>
            {expanded ? "Hide category details" : "Explore all categories"}
            <ChevronDown className={`transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
          </Button>
        </div>
      </section>
    </MotionConfig>
  );
}

const metrics = ["GMV & growth", "ROAS & ad cost", "Conversion", "Account health", "Stock cover", "Returns", "Profit by country", "Profit by category"];

export function PerformanceRibbon() {
  return (
    <section id="performance" className="bg-lime px-5 py-10 text-lime-foreground sm:px-6" aria-labelledby="performance-title">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-6 lg:flex-row lg:items-center">
        <div className="shrink-0">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">Performance</p>
          <h2 id="performance-title" className="mt-1 font-display text-2xl sm:text-3xl font-bold">Every number. One next move.</h2>
        </div>
        <div className="flex flex-wrap gap-2 lg:ml-auto lg:justify-end">
          {metrics.map((metric) => <span key={metric} className="rounded-full border border-lime-foreground/25 px-3 py-1.5 text-[10px] sm:text-xs font-semibold">{metric}</span>)}
        </div>
      </div>
    </section>
  );
}

const promises = [
  { icon: Handshake, title: "Growth partner", text: "Launch is only day one." },
  { icon: Layers3, title: "One simple model", text: "Subscription or commission. Never both." },
  { icon: ShieldCheck, title: "Clear governance", text: "Defined SLAs. Transparent reporting." },
];

export function PartnershipAndResults() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-secondary px-5 py-20 sm:px-6 lg:py-28" aria-labelledby="partner-title">
        <div className="mx-auto max-w-7xl">
          <SectionHeading id="partner-title" eyebrow="Built for the long term" title="We grow when you grow." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {promises.map(({ icon: Icon, title, text }, index) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="rounded-3xl border border-border bg-card p-7">
                <Icon className="size-8 text-link" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-6 font-display text-2xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 grid gap-5 lg:grid-cols-2" aria-label="Client results">
            <motion.figure initial={{ opacity: 0, rotateY: -8, y: 20 }} whileInView={{ opacity: 1, rotateY: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }} className="rounded-[2rem] bg-ink p-8 text-ink-foreground sm:p-10">
              <span className="font-display text-7xl leading-none text-lime">“</span>
              <blockquote className="mt-2 font-display text-2xl font-semibold leading-snug">Selling on Flipkart and Amazon within days. Packaging and delivery in one dashboard.</blockquote>
              <figcaption className="mt-7 text-sm"><strong>Sneha Reddy</strong><span className="block text-ink-foreground/65">Kalpavriksha Handlooms · Hyderabad</span></figcaption>
            </motion.figure>
            <motion.figure initial={{ opacity: 0, rotateY: 8, y: 20 }} whileInView={{ opacity: 1, rotateY: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }} className="relative overflow-hidden rounded-[2rem] bg-lime p-8 text-lime-foreground sm:p-10">
              <p className="font-display text-7xl font-bold leading-none sm:text-8xl">3X</p>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.16em]">growth in six months</p>
              <blockquote className="mt-7 max-w-md font-display text-xl font-semibold">Now selling on Meesho and JioMart.</blockquote>
              <figcaption className="mt-5 text-sm"><strong>Ravi Bansal</strong><span className="block opacity-65">Bansal FMCG Exports · Jaipur</span></figcaption>
            </motion.figure>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export function ContactSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className="px-5 py-20 sm:px-6" aria-labelledby="contact-title">
        <div className="relative mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] bg-ink text-ink-foreground">
          <img src={globalFulfilment} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end lg:p-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">Your next market is waiting</p>
              <h2 id="contact-title" className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[0.98] sm:text-6xl lg:text-7xl">Let’s put your products in motion.</h2>
              <p className="mt-5 flex items-start gap-2 text-sm text-ink-foreground/70"><MapPin className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />HiTech City, Madhapur, Hyderabad</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild size="lg" className="h-14 bg-lime px-7 font-bold text-lime-foreground hover:bg-lime/85">
                <Link to="/contact">Contact our team <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
