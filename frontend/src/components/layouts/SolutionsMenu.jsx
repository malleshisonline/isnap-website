import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Camera, ChevronDown, Globe, Megaphone, Store, Truck } from "lucide-react";
import { serviceNavigation } from "@/lib/solutions-data";
import { Button } from "@/components/ui/button";

const serviceIcons = [Store, Globe, Megaphone, Truck, Camera];

function SolutionsMenu({ mobile = false, onNavigate }) {
  const title = "Services";
  const [open, setOpen] = useState(false);
  const [marketplaceOpen, setMarketplaceOpen] = useState(false);
  const id = useId();
  const reduced = useReducedMotion();
  const close = () => {
    setOpen(false);
    setMarketplaceOpen(false);
    onNavigate?.();
  };

  return (
    <div
      className={mobile ? "border-b border-border" : "relative"}
      onMouseEnter={() => { if (!mobile) setOpen(true); }}
      onMouseLeave={() => { if (!mobile) setOpen(false); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); event.stopPropagation(); } }}
    >
      <Button type="button" variant="ghost" aria-expanded={open} aria-controls={id} onClick={() => setOpen((value) => !value)} className={mobile ? "h-auto w-full justify-between rounded-none px-0 py-4 text-base" : "h-auto px-0 py-2 text-base font-medium text-foreground/70 hover:bg-transparent hover:text-foreground aria-expanded:text-foreground"}>
        {title}
      </Button>
      <AnimatePresence>
        {open && (
          <motion.div id={id} initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : 6 }} transition={{ duration: reduced ? 0 : 0.2 }} className={mobile ? "pb-4" : "absolute left-0 top-full z-50 w-[720px] pt-3"}>
            <div className={mobile ? "" : "grid grid-cols-[1.4fr_1fr] gap-6 rounded-md border border-border bg-popover p-6 text-popover-foreground shadow-xl"}>
              <div>
                {!mobile && <p className="mb-3 text-lg font-bold">{title}</p>}
                <ul className="space-y-1">
                  {serviceNavigation.map((service, index) => {
                    const Icon = serviceIcons[index] ?? Store;
                    return (
                      <li key={service.name}>
                        {"children" in service ? (
                          <>
                            <Button type="button" variant="ghost" aria-expanded={marketplaceOpen} aria-controls={`${id}-marketplace`} onClick={() => setMarketplaceOpen((value) => !value)} className="h-auto w-full justify-start gap-3 whitespace-normal px-4 py-3 text-left text-foreground">
                              <Icon aria-hidden="true" className="shrink-0 text-link" />
                              <span className="flex-1">{service.name}</span>
                              <ChevronDown aria-hidden="true" className={`transition-transform ${marketplaceOpen ? "rotate-180" : ""}`} />
                            </Button>
                            {marketplaceOpen && (
                              <ul id={`${id}-marketplace`} className="mb-2 ml-6 border-l border-border pl-3">
                                {service.children.map((child) => (
                                  <li key={child.slug}><Link to={`/solutions/${child.slug}`} onClick={close} className={itemCls}>{child.name}</Link></li>
                                ))}
                              </ul>
                            )}
                          </>
                        ) : (
                          <Link to={`/solutions/${service.slug}`} onClick={close} className={`${itemCls} flex items-center gap-3`}>
                            <Icon aria-hidden="true" className="size-4 shrink-0 text-link" /><span>{service.name}</span>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
              {!mobile && (
                <div className="flex h-fit flex-col gap-4 rounded-md border border-border bg-secondary p-6">
                  <p className="font-display text-xl font-bold leading-tight">One team for your next chapter.</p>
                  <p className="text-sm leading-6 text-muted-foreground">Not sure where to start? Tell us about your products and goals.</p>
                  <Button asChild variant="brand" size="nav" className="mt-2 w-fit"><Link to="/contact" onClick={close}>Book a growth call</Link></Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const itemCls = "block rounded-md px-4 py-3 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

export default SolutionsMenu;
