import { Link, useLocation } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { useTheme } from './theme-context';
import { Button } from '@/components/ui/button';
import darkLogo from '@/assets/isnap logo.png';
import lightLogo from '@/assets/isnap-logo-light.png';
import { companyLinks, exploreLinks } from '@/lib/navigation';
const linkClass = "w-fit text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-link hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

const socialLinks = [
    { name: "Instagram", href: "https://www.instagram.com/isnaponline?avpt=dmdob3QyM2Zyazcw", Icon: FaInstagram },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/isnap-online-private-limited/", Icon: FaLinkedin },
    { name: "Facebook", href: "https://www.facebook.com/share/1EP2PEMxE4/", Icon: FaFacebook },
];
const Footer = () => {
    const { theme } = useTheme();
    const { pathname } = useLocation();
    return (
        <footer className="border-t border-border bg-background">
            {pathname !== '/contact' && (
                <div className="border-b border-border">
                    <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-10">
                        <div>
                            <h2 className="text-xl font-bold tracking-tight text-[#0b0b0b] sm:text-2xl">
                                Have a question about selling <span className="text-lime">online?</span>
                            </h2>
                            <p className="mt-1.5 text-sm text-muted-foreground">Tell us about your brand and the markets you want to reach.</p>
                        </div>
                        <Button asChild variant="brand" size="nav" className="shrink-0 text-white">
                            <Link to="/contact">Contact us</Link>
                        </Button>
                    </div>
                </div>
            )}
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 sm:gap-x-12 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,2fr)_1fr_1fr_minmax(0,1.3fr)] lg:py-16">

                {/* Brand */}
                <div className="col-span-2 min-w-0 lg:col-span-1">
                    <Link to="/" className="inline-block" aria-label="iSnap home">
                        <img
                            src={theme === 'dark' ? lightLogo : darkLogo}
                            alt="iSnap"
                            className="h-12 w-auto object-contain md:h-16"
                        />
                    </Link>
                    <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                        Global eCommerce growth platform for brands and manufacturers, from India to the world.
                    </p>
                </div>

                <nav aria-label="Footer explore" className=" min-w-0 flex-col gap-2.5 sm:gap-4 hidden sm:flex">
                    <h2 className="mb-1 font-sans text-sm font-bold text-foreground sm:mb-2">Explore</h2>
                    {exploreLinks.map((link) => (
                        <Link key={link.name} to={link.to} className={linkClass}>{link.name}</Link>
                    ))}
                </nav>

                <nav aria-label="Footer company" className=" min-w-0 flex-col gap-2.5 sm:gap-4 hidden sm:flex">
                    <h2 className="mb-1 font-sans text-sm font-bold text-foreground sm:mb-2">Company</h2>
                    {companyLinks.map((link) => (
                        <Link key={link.name} to={link.to} className={linkClass}>{link.name}</Link>
                    ))}
                </nav>

                {/* Get in touch */}
                <div className="col-span-2 flex min-w-0 flex-col gap-2.5 sm:gap-4 lg:col-span-1">
                    <h2 className="mb-1 font-sans text-sm font-bold text-foreground sm:mb-2 hidden sm:block">Get in touch</h2>

                    <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-start lg:gap-4">
                        <div className=" min-w-0 flex-col gap-2.5 sm:gap-4 hidden sm:flex">
                            <a href="mailto:support@isnap.in" className={`${linkClass} break-all`}>support@isnap.in</a>
                            <a href="tel:+919052640916" className={linkClass}>+91 90526 40916</a>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 lg:mt-2" aria-label="Social media">
                            {socialLinks.map(({ name, href, Icon }) => (
                                <a
                                    key={name}
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={name}
                                    className="group relative grid size-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary hover:text-link"
                                >
                                    <Icon aria-hidden="true" className="size-4" />
                                    <span className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-2 py-1 text-xs font-medium text-background opacity-0 shadow-sm transition-all duration-200 group-hover:-top-10 group-hover:opacity-100 md:block">
                                        {name}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto flex max-w-7xl flex-col gap-1 border-t border-border px-5 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-center sm:gap-2 sm:px-6 sm:py-6 sm:text-center justify-center items-center">
                <span>© {new Date().getFullYear()} isnap. All rights reserved.</span>
                <span>ISNAP ONLINE PVT LTD | Hyderabad, Telangana.</span>
            </div>
        </footer>
    )
}

export default Footer
