import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion,AnimatePresence } from 'framer-motion';
import AnimatedLogo from './AnimatedLogo';
import SolutionsMenu from './SolutionsMenu';
import ThemeToggle from './ThemeToggle';
import { useTheme } from './theme-context';
import { ArrowRight, Menu, X } from 'lucide-react';

const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;

    window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - 96,
        behavior: "auto",
    });
};

const Navbar = () => {
    const { theme } = useTheme();
    const location = useLocation();
    const isHomePage = location.pathname === "/";
    const navShellClassName = theme === "dark"
        ? "navbar-theme mx-auto mt-3 flex min-h-16 w-full max-w-[90rem] items-center justify-between gap-4 rounded-2xl border border-border px-4 py-2 shadow-lg backdrop-blur-xl sm:mt-4 sm:px-6"
        : "mx-auto mt-3 flex min-h-16 w-full max-w-[90rem] items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/85 px-4 py-2 text-slate-900 shadow-[0_8px_30px_rgba(27,54,31,0.12)] backdrop-blur-xl sm:mt-4 sm:px-6";
    const mobileMenuClassName = theme === "dark"
        ? "navbar-theme mt-2 overflow-hidden rounded-2xl border border-border px-6 shadow-lg backdrop-blur-xl transition-colors duration-300 xl:hidden"
        : "mt-2 overflow-hidden rounded-2xl border border-white/80 bg-white/95 px-6 text-slate-900 shadow-lg backdrop-blur-xl xl:hidden";

    const [mobileOpen, setMobileOpen] = useState(false);
    const close = () => setMobileOpen(false);
    const handleSectionClick = (id) => {
        close();
        if (location.pathname === "/" && location.hash === `#${id}`) {
            scrollToSection(id);
        }
    };

    useEffect(() => {
        if (!location.hash) return undefined;

        const id = location.hash.slice(1);
        const frame = window.requestAnimationFrame(() => scrollToSection(id));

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
            <motion.header data-theme={theme} className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-5 sm:pt-4">
                <div className={navShellClassName}>
                    <AnimatedLogo />
                    <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm font-semibold text-foreground xl:flex">
                        <SolutionsMenu/>
                        <Link to="/marketplaces" className="transition-colors hover:text-foreground">Marketplaces</Link>
                        <Link to="/#journey" onClick={() => handleSectionClick("journey")} className="transition-colors hover:text-foreground">How it works</Link>
                        <Link to="/case-studies" className="transition-colors hover:text-foreground">Case studies</Link>
                        <Link to="/#iboss" onClick={() => handleSectionClick("iboss")} className="transition-colors hover:text-foreground">iBoss</Link>
                        <Link to="/contact" className="transition-colors hover:text-foreground">Company</Link>
                    </nav>
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <Link to="/contact" className="hidden items-center rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-lime-foreground transition-colors hover:bg-lime/85 sm:inline-flex">Start selling <ArrowRight aria-hidden="true" className="ml-2 size-4" /></Link>
                        <button type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((value) => !value)} className="grid size-10 place-items-center rounded-full hover:bg-secondary xl:hidden">
                            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                        </button>
                    </div>
                </div>
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.nav data-theme={theme} aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className={mobileMenuClassName}>
                            <div className="mx-auto flex max-w-xl flex-col py-3 font-medium">
                                {mobileLinks}
                                <Link to="/contact" onClick={close} className="mt-4 rounded-md bg-lime px-5 py-3 text-center font-bold text-lime-foreground">Start selling</Link>
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </motion.header>
            {!isHomePage && <div aria-hidden="true" className="h-24" />}

        </>
    )
}

export default Navbar
