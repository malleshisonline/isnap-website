import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion,AnimatePresence } from 'framer-motion';
import AnimatedLogo from './AnimatedLogo';
import SolutionsMenu from './SolutionsMenu';
import ThemeToggle from './ThemeToggle';
import { useTheme } from './theme-context';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const { theme } = useTheme();
    const location = useLocation();

    const [mobileOpen, setMobileOpen] = useState(false);
    const close = () => setMobileOpen(false);
    const handleSectionClick = (id) => {
        close();
        if (location.pathname === "/" && location.hash === `#${id}`) {
            document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
        }
    };

    useEffect(() => {
        if (!location.hash) return undefined;

        const id = location.hash.slice(1);
        const frame = window.requestAnimationFrame(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
        });

        return () => window.cancelAnimationFrame(frame);
    }, [location.hash, location.pathname]);

    const mobileLinks = (
        <>
            <SolutionsMenu mobile onNavigate={close} />
            <Link to="/marketplaces" onClick={close} className="border-b border-border py-4">Marketplaces</Link>
            <Link to="/#journey" onClick={() => handleSectionClick("journey")} className="border-b border-border py-4">How it works</Link>
            <Link to="/case-studies" onClick={close} className="border-b border-border py-4">Case studies</Link>
            <Link to="/#iboss" onClick={() => handleSectionClick("iboss")} className="border-b border-border py-4">iBoss</Link>
            <Link to="/contact" onClick={close} className="border-b border-border py-4">Company</Link>
        </>
    );

    return (
        <>
            <motion.header data-theme={theme} className="navbar-theme sticky top-0 z-50 border-b border-border transition-colors duration-300">
                <div className="mx-auto flex min-h-[73px] max-w-[90rem] items-center justify-between gap-4 px-5 py-3 sm:px-6">
                    <AnimatedLogo/>
                    <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm  text-muted-foreground font-semibold xl:flex">
                        <SolutionsMenu/>
                        <Link to="/marketplaces" className="transition-colors hover:text-foreground">Marketplaces</Link>
                        <Link to="/#journey" onClick={() => handleSectionClick("journey")} className="transition-colors hover:text-foreground">How it works</Link>
                        <Link to="/case-studies" className="transition-colors hover:text-foreground">Case studies</Link>
                        <Link to="/#iboss" onClick={() => handleSectionClick("iboss")} className="transition-colors hover:text-foreground">iBoss</Link>
                        <Link to="/contact" className="transition-colors hover:text-foreground">Company</Link>
                    </nav>
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <Link to="/contact" className="hidden rounded-md bg-lime px-5 py-2.5 text-sm font-bold text-lime-foreground transition-colors hover:bg-lime/85 sm:inline-flex">Start selling</Link>
                        <button type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((value) => !value)} className="grid size-10 place-items-center rounded-md hover:bg-secondary xl:hidden">
                            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                        </button>
                    </div>
                </div>
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.nav data-theme={theme} aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="navbar-theme overflow-hidden border-t border-border px-6 transition-colors duration-300 xl:hidden">
                            <div className="mx-auto flex max-w-xl flex-col py-3 font-medium">
                                {mobileLinks}
                                <Link to="/contact" onClick={close} className="mt-4 rounded-md bg-lime px-5 py-3 text-center font-bold text-lime-foreground">Start selling</Link>
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </motion.header>

        </>
    )
}

export default Navbar
