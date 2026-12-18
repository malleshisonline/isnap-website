import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import NavDropdown from './NavDropdown';
import AuditButton from './AuditButton';
import { mainLinks, services } from '@/lib/navigation';

const HEADER_OFFSET = 80;

const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;

    window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
        behavior: "auto",
    });
};

const servicesAside = (close) => (
    <div className="flex h-fit flex-col gap-3 rounded-xl bg-[#f1f9e3] p-5">
        <p className="text-lg font-bold leading-tight">One team for your next chapter.</p>
        <p className="text-sm leading-6 text-muted-foreground">Not sure where to start? Tell us about your products and goals.</p>
        <AuditButton className="mt-1 w-fit text-white" onClick={close} />
    </div>
);

const Navbar = () => {
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const close = () => setMobileOpen(false);

    const handleLinkClick = (section) => {
        close();
        if (section && location.pathname === "/" && location.hash === `#${section}`) {
            scrollToSection(section);
        }
    };

    useEffect(() => {
        if (!location.hash) return undefined;

        const id = location.hash.slice(1);
        const frame = window.requestAnimationFrame(() => scrollToSection(id));

        return () => window.cancelAnimationFrame(frame);
    }, [location.hash, location.pathname]);

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background text-foreground">
                <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-6 lg:h-20">
                    <div className="flex items-center gap-8 2xl:gap-10">
                        <BrandLogo />

                        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-[15px] font-medium xl:flex 2xl:gap-7 2xl:text-base">
                            <NavDropdown title="Services" items={services} aside={servicesAside} panelClassName="w-[680px]" />
                            {mainLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    onClick={() => handleLinkClick(link.section)}
                                    className="text-foreground/70 transition-colors hover:text-foreground"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="flex items-center gap-2">
                        <AuditButton className="hidden text-white sm:inline-flex" />
                        <button
                            type="button"
                            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-navigation"
                            onClick={() => setMobileOpen((value) => !value)}
                            className="grid size-10 place-items-center rounded-md hover:bg-secondary xl:hidden"
                        >
                            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                        </button>
                    </div>
                </div>

                {mobileOpen && (
                    <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background xl:hidden">
                        <div className="mx-auto flex max-w-7xl flex-col px-5 py-2 font-medium sm:px-8">
                            <NavDropdown title="Services" items={services} mobile onNavigate={close} />
                            {mainLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    onClick={() => handleLinkClick(link.section)}
                                    className="border-b border-border py-4"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <AuditButton className="my-4 w-full text-white" onClick={close} />
                        </div>
                    </nav>
                )}
            </header>
            <div aria-hidden="true" className="h-16 lg:h-20" />
        </>
    )
}

export default Navbar
