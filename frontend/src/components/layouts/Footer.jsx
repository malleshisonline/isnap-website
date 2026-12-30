import { Link, useLocation } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { Globe, Mail, Phone } from 'lucide-react';
import { useTheme } from './theme-context';
import { Button } from '@/components/ui/button';
import darkLogo from '@/assets/isnap-logo.webp';
import lightLogo from '@/assets/isnap-logo-light.webp';
import { companyLinks, exploreLinks, serviceGroups } from '@/lib/navigation';
import { contactDetails } from '@/lib/Contact';

const linkClass = "text-sm leading-5 text-[#0b0b0b]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";
const contactLinkClass = `${linkClass} inline-flex items-center gap-2.5`;

const socialLinks = [
    { name: "Instagram", href: "https://www.instagram.com/isnaponline?avpt=dmdob3QyM2Zyazcw", Icon: FaInstagram },
    { name: "LinkedIn", href: contactDetails.linkedinHref, Icon: FaLinkedin },
    { name: "WhatsApp", href: contactDetails.whatsappHref, Icon: FaWhatsapp },
    { name: "Facebook", href: "https://www.facebook.com/share/1EP2PEMxE4/", Icon: FaFacebook },
];

// Every column of the single footer row. On phones they pair up, and the last group spans both columns.
const columns = [
    { title: 'Explore', links: exploreLinks },
    { title: 'Company', links: companyLinks },
    ...serviceGroups.map((group) => ({ title: group.name, links: group.services })),
];

const FooterColumn = ({ title, links }) => (
    <nav aria-label={`Footer ${title}`} className="group min-w-0 max-sm:last:col-span-2">
        <h2 className="text-sm font-bold leading-5 text-[#0b0b0b]">{title}</h2>
        <ul className="mt-3 grid gap-x-6 gap-y-2.5 max-sm:group-last:grid-cols-2 lg:mt-4">
            {links.map((link) => (
                <li key={link.name} className="leading-5">
                    <Link to={link.to} className={linkClass}>{link.name}</Link>
                </li>
            ))}
        </ul>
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
    ['/about', '/contact', '/how-we-work', '/marketplaces', '/privacy-policy'].includes(pathname) || /^\/(blog|services)\//.test(pathname);

const Footer = () => {
    const { theme } = useTheme();
    const { pathname } = useLocation();

    return (
        <footer className="bg-white">
            {!hasOwnCta(pathname) && <ContactBand />}

            <div className="mt-12 rounded-t-[2rem] border-t border-black/10 bg-[#f4f5f2] lg:mt-16">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 sm:grid-cols-3 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_auto_auto_repeat(3,minmax(0,1.1fr))] lg:gap-x-7 lg:py-12 xl:gap-x-10">
                    <div className="col-span-2 min-w-0 sm:col-span-1">
                        <Link to="/" className="inline-block" aria-label="iSnap home">
                            <img src={theme === 'dark' ? lightLogo : darkLogo} alt="iSnap" width={480} height={177} loading="lazy" className="h-12 w-auto object-contain" />
                        </Link>
                        <ul className="mt-4 grid gap-2.5">
                            <li>
                                <a href={`mailto:${contactDetails.email}`} className={contactLinkClass}>
                                    <Mail aria-hidden="true" className="size-4 shrink-0" />
                                    {contactDetails.email}
                                </a>
                            </li>
                            <li>
                                <a href={contactDetails.phoneHref} className={contactLinkClass}>
                                    <Phone aria-hidden="true" className="size-4 shrink-0" />
                                    {contactDetails.phoneDisplay}
                                </a>
                            </li>
                            <li>
                                <a href={contactDetails.websiteHref} className={contactLinkClass}>
                                    <Globe aria-hidden="true" className="size-4 shrink-0" />
                                    {contactDetails.website}
                                </a>
                            </li>
                        </ul>
                        <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="iSnap on social media">
                            {socialLinks.map(({ name, href, Icon }) => (
                                <li key={name}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${name} (opens in a new tab)`}
                                        className="grid size-9 place-items-center rounded-full border border-black/10 bg-white text-[#0b0b0b]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                                    >
                                        <Icon aria-hidden="true" className="size-4" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {columns.map((column) => <FooterColumn key={column.title} {...column} />)}
                </div>

                <div className="border-t border-black/10">
                    <p className="mx-auto max-w-7xl px-5 pt-5 text-xs leading-5 text-[#0b0b0b]/60 sm:pl-8 sm:pr-28 lg:pr-40">
                        Marketplace names and logos, where displayed, are used only to indicate platform coverage and service capabilities. Their use does not imply any official partnership, endorsement or authorisation unless expressly stated.
                    </p>
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-5 pb-24 pt-5 text-xs text-[#0b0b0b]/60 sm:px-8 sm:pb-5">
                        <p suppressHydrationWarning>© {new Date().getFullYear()} {contactDetails.company}. All rights reserved.</p>
                        <Link to="/privacy-policy" className="py-1 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime">Privacy Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
