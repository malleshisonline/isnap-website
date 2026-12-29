import { Link, useLocation } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useTheme } from './theme-context';
import { Button } from '@/components/ui/button';
import darkLogo from '@/assets/isnap-logo.webp';
import lightLogo from '@/assets/isnap-logo-light.webp';
import { companyLinks, exploreLinks, serviceGroups } from '@/lib/navigation';
import { contactDetails } from '@/lib/Contact';

const linkClass = "w-fit text-sm text-[#0b0b0b]/65 underline-offset-4 transition-colors hover:text-[#0b0b0b] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

const socialLinks = [
    { name: "Instagram", href: "https://www.instagram.com/isnaponline?avpt=dmdob3QyM2Zyazcw", Icon: FaInstagram },
    { name: "LinkedIn", href: contactDetails.linkedinHref, Icon: FaLinkedin },
    { name: "Facebook", href: "https://www.facebook.com/share/1EP2PEMxE4/", Icon: FaFacebook },
];

const headingClass = "text-xs font-bold uppercase tracking-[0.2em] text-[#0b0b0b]";

const columns = [
    { title: 'Explore', links: exploreLinks },
    { title: 'Company', links: companyLinks },
];

// All 11 services in the same three groups as the header menu.
const FooterServices = () => (
    <nav aria-label="Footer services" className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-t border-black/10 py-9 lg:py-12">
            <h2 className={headingClass}>Services</h2>
            <div className="mt-5 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
                {serviceGroups.map((group) => (
                    <div key={group.name}>
                        <h3 className="text-sm font-bold text-[#0b0b0b]">{group.name}</h3>
                        <ul className="mt-3 flex flex-col gap-y-2.5">
                            {group.services.map((service) => (
                                <li key={service.slug}>
                                    <Link to={service.to} className={linkClass}>{service.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </nav>
);

const ContactBand = () => (
    <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:pt-16">
        <div className="relative flex flex-col items-start gap-5 overflow-hidden rounded-[2rem] border border-lime/40 bg-linear-to-br from-[#eef8dc] via-white to-[#e4f4c6] px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10">
            <div>
                <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#0b0b0b] sm:text-3xl">
                    Have a question about selling <span className="text-lime">online?</span>
                </h2>
                <p className="mt-2 max-w-md text-[15px] leading-7 text-muted-foreground">
                    Tell us about your brand and the markets you want to reach.
                </p>
            </div>
            <Button asChild variant="brand" size="nav" className="shrink-0 text-white">
                <Link to="/contact">Contact us</Link>
            </Button>
        </div>
    </div>
);

// These pages already end with their own contact call to action.
const hasOwnCta = (pathname) =>
    ['/contact', '/marketplaces'].includes(pathname) || pathname.startsWith('/blog/');

const Footer = () => {
    const { theme } = useTheme();
    const { pathname } = useLocation();

    return (
        <footer className="bg-white">
            {!hasOwnCta(pathname) && <ContactBand />}

            <div className="mt-12 rounded-t-[2rem] border-t border-black/10 bg-[#f4f5f2] lg:mt-16">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-9 px-5 py-10 sm:grid-cols-3 sm:gap-y-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1.6fr)_1fr_1fr_minmax(0,1.3fr)] lg:gap-x-10 lg:py-14">
                    <div className="col-span-2 min-w-0 sm:col-span-3 lg:col-span-1">
                        <Link to="/" className="inline-block" aria-label="iSnap home">
                            <img src={theme === 'dark' ? lightLogo : darkLogo} alt="iSnap" width={480} height={177} loading="lazy" className="h-12 w-auto object-contain md:h-14" />
                        </Link>
                        <p className="mt-4 max-w-xs text-sm leading-6 text-[#0b0b0b]/65">
                            Global eCommerce growth platform for brands and manufacturers, from India to the world.
                        </p>
                        <ul className="mt-5 flex items-center gap-2.5" aria-label="iSnap on social media">
                            {socialLinks.map(({ name, href, Icon }) => (
                                <li key={name}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${name} (opens in a new tab)`}
                                        className="grid size-9 place-items-center rounded-full border border-black/10 bg-white text-[#0b0b0b]/70 transition-colors hover:border-lime hover:bg-lime/15 hover:text-[#0b0b0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                                    >
                                        <Icon aria-hidden="true" className="size-4" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {columns.map(({ title, links }) => (
                        <nav key={title} aria-label={`Footer ${title.toLowerCase()}`} className="min-w-0">
                            <h2 className={headingClass}>{title}</h2>
                            <ul className="mt-4 flex flex-col gap-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link to={link.to} className={linkClass}>{link.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    <div className="col-span-2 min-w-0 sm:col-span-1">
                        <h2 className={headingClass}>Get in touch</h2>
                        <ul className="mt-4 flex flex-col gap-3 text-sm">
                            <li>
                                <a href={`mailto:${contactDetails.email}`} className={`${linkClass} inline-flex items-center gap-2.5 break-all`}>
                                    <Mail aria-hidden="true" className="size-4 shrink-0 text-lime" />
                                    {contactDetails.email}
                                </a>
                            </li>
                            <li>
                                <a href={contactDetails.phoneHref} className={`${linkClass} inline-flex items-center gap-2.5`}>
                                    <Phone aria-hidden="true" className="size-4 shrink-0 text-lime" />
                                    {contactDetails.phoneDisplay}
                                </a>
                            </li>
                            <li>
                                <a href={contactDetails.whatsappHref} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-2.5`}>
                                    <FaWhatsapp aria-hidden="true" className="size-4 shrink-0 text-lime" />
                                    WhatsApp us
                                    <span className="sr-only">(opens in a new tab)</span>
                                </a>
                            </li>
                            <li className="flex items-start gap-2.5 text-[#0b0b0b]/65">
                                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-lime" />
                                <span>Madhapur, Hyderabad, Telangana</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <FooterServices />

                <div className="border-t border-black/10">
                    <p className="mx-auto max-w-7xl px-5 pt-5 text-xs leading-5 text-[#0b0b0b]/60 sm:pl-8 sm:pr-28 lg:pr-40">
                        Marketplace names and logos, where displayed, are used only to indicate platform coverage and service capabilities. Their use does not imply any official partnership, endorsement or authorisation unless expressly stated.
                    </p>
                    <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-[#0b0b0b]/60 sm:px-8">
                        © {new Date().getFullYear()} {contactDetails.company}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
