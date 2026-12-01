import { marketplaces,slugOf } from './MarketPlaces';
import { useState } from 'react';
import { AnimatePresence,motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const solutions = [
    { slug: "ecommerce", name: "Ecommerce" },
    { slug: "marketplace-management", name: "Marketplace management" },
    { slug: "performance-marketing", name: "Performance marketing" },
    { slug: "brand-content", name: "Brand content" },
];

const SolutionsMenu = ({ kind = "solutions" }) => {
    const title = kind === "solutions" ? "Solutions" : "Marketplaces";
    const [open, setOpen] = useState(false);
    return (
        <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex items-center gap-1.5 py-2 transition-colors hover:text-foreground">
        {title}<ChevronDown aria-hidden="true" className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.25 }} className={`absolute top-full z-50 w-[720px] pt-3 ${kind === "solutions" ? "left-0" : "left-1/2 -translate-x-1/2"}`}>
            <div className="grid grid-cols-[1.4fr_1fr] gap-6 rounded-md border border-border bg-popover p-6 text-popover-foreground shadow-xl">
              <div>
                <p className="mb-3 text-lg font-bold">{title}</p>
                <ul className={kind === "solutions" ? "space-y-1" : "grid grid-cols-2 gap-1"}>
                  {kind === "solutions" ? solutions.map((solution, index) => (
                    <motion.li key={solution.slug} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }}>
                      <Link to={`/services/${solution.slug}`} onClick={() => setOpen(false)} className={itemCls}>{solution.name}</Link>
                    </motion.li>
                  )) : [
                    <motion.li key="all" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}>
                      <Link to="/marketplaces" onClick={() => setOpen(false)} className={itemCls}>All marketplaces</Link>
                    </motion.li>,
                    ...marketplaces.map((marketplace, index) => (
                      <motion.li key={marketplace.name} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: (index + 1) * 0.035 }}>
                        <Link to={`/marketplaces/${slugOf(marketplace)}`} onClick={() => setOpen(false)} className={itemCls}>{marketplace.name}</Link>
                      </motion.li>
                    )),
                  ]}
                </ul>
              </div>
              <div className="flex h-fit flex-col gap-4 rounded-md bg-lime p-6 text-lime-foreground">
                <p className="font-display text-2xl font-bold leading-tight">One team for your next chapter.</p>
                <p className="text-sm leading-6 text-lime-foreground/75">Not sure where to start? Tell us about your products and goals.</p>
                <Link to="/contact" onClick={() => setOpen(false)} className="mt-2 w-fit rounded-md bg-ink px-5 py-3 text-sm font-bold text-ink-foreground">Start selling</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    )
}
const itemCls = "block rounded-md px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary";
export default SolutionsMenu
