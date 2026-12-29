import { contactDetails } from '@/lib/Contact'

// Wording from https://www.isnap.in/privacy-policy. Change it only with the owner's approval.
export const effectiveDate = 'Jan 2nd, 2024'

export const policyIntro = [
    'At iSnap, your privacy is important to us. This Privacy Policy outlines how we collect, use, store, share, and protect the personal and business information provided by our sellers and website users through our website and associated services.',
    'Our services are managed by the iSnap team with technology and automation support, including end-to-end tracking and reporting managed by our team. iBOSS AI is currently in development, with its launch targeted for November 2027.',
    'By using our website and services, you consent to the practices outlined in this Privacy Policy.',
]

// blocks: a string is a paragraph, an array is a list, { heading } is a sub-heading.
export const policySections = [
    {
        id: 'information-we-collect',
        title: 'Information We Collect',
        blocks: [
            'We collect the following types of information from you during onboarding and service delivery:',
            { heading: 'a) Business Information' },
            ['Company Name', 'GST Number', 'Brand Ownership Documents', 'Bank Details for Payment Reconciliation', 'Product Data (SKU, pricing, MRP, specifications)', 'Shipping and Warehouse Addresses'],
            { heading: 'b) Personal Information' },
            ['Contact Name', 'Email Address', 'Phone Number', 'Designation and Identification (for KYC verification)'],
            { heading: 'c) Usage Data' },
            [
                'Website usage behavior',
                'IP address, browser type, device identifiers',
                'Website usage data and interactions with currently available ISNAP services. iBOSS AI dashboard usage data will be collected only after the platform becomes operational.',
                'Pages visited and actions taken (login, uploads, analytics, etc.)',
            ],
        ],
    },
    {
        id: 'how-we-use-your-information',
        title: 'How We Use Your Information',
        blocks: [
            'The information collected is used strictly for legitimate business purposes, including:',
            [
                'Onboarding sellers on national and international eCommerce and quick commerce platforms',
                'Managing product listings, pricing, inventory, orders, and returns',
                'Executing digital marketing and SEO campaigns',
                'Designing and managing your eCommerce store',
                'Analyzing performance metrics through technology-enabled processes and reporting managed by the iSnap team.',
                'Facilitating logistics services and delivery',
                'Processing payments and reconciliations',
                'Sending business reports, updates, alerts, and customer service communication',
                'Improving our service offerings, internal processes, and technology-enabled automation tools.',
            ],
        ],
    },
    {
        id: 'information-sharing',
        title: 'Information Sharing',
        blocks: [
            'We do not sell or rent your personal or business data to third parties. However, we may share necessary information with:',
            [
                'Authorized eCommerce platforms (e.g., Amazon, Flipkart, Walmart) for account creation and maintenance',
                'Logistics and courier partners for shipment management',
                'Payment gateways and reconciliation services',
                'Legal or regulatory authorities, if required by law',
                'Technology service providers who support our website, internal technology systems, automation processes, and AI development initiatives, subject to strict confidentiality agreements.',
            ],
        ],
    },
    {
        id: 'data-security',
        title: 'Data Security',
        blocks: [
            'We implement industry-standard security protocols to protect your data:',
            [
                'SSL encryption across all data exchanges',
                'Secure hosting environments and firewalls',
                'Controlled user access to sensitive systems',
                'Regular audits and monitoring to prevent unauthorized access',
            ],
            'Despite these efforts, no online system is 100% secure. We encourage users to keep their login credentials confidential and report any suspicious activity immediately.',
        ],
    },
    {
        id: 'cookies',
        title: 'Cookies and Tracking Technologies',
        blocks: ['We use cookies, tracking pixels, and analytics tools to understand user behavior, improve user experience, and support performance enhancements across the website. These technologies also help the iSnap team monitor and improve its service delivery and reporting processes. You may disable cookies through your browser settings, though some website features may be limited.'],
    },
    {
        id: 'data-retention',
        title: 'Data Retention',
        blocks: [
            'We retain your data for as long as:',
            [
                'You are an active seller or service user',
                'It is necessary to fulfill our business obligations and comply with laws',
                'It is necessary for providing our services, fulfilling contractual obligations, resolving disputes, or complying with applicable legal and regulatory requirements.',
            ],
            'After disengagement, we retain only the data required for legal, accounting, and tax purposes.',
        ],
    },
    {
        id: 'your-rights',
        title: 'Your Rights',
        blocks: [
            'As a seller or user of ISNAP services, you have the right to:',
            [
                'Access the information we hold about you',
                'Request corrections or updates to your data',
                'Request deletion of your data (subject to contractual or legal obligations)',
                'Withdraw consent for marketing or non-transactional communication',
            ],
            `To exercise any of these rights, please email us at ${contactDetails.email}.`,
        ],
    },
    {
        id: 'childrens-privacy',
        title: 'Children’s Privacy',
        blocks: ['Our services are intended for businesses and individuals over the age of 18. We do not knowingly collect information from minors. If you believe we have inadvertently collected such data, contact us immediately for removal.'],
    },
    {
        id: 'changes',
        title: 'Changes to This Privacy Policy',
        blocks: ['We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. Continued use of our services after changes constitutes your agreement to the revised policy.'],
    },
    {
        id: 'third-party-links',
        title: 'Third-Party Links',
        blocks: ['Our website may contain links to third-party websites. ISNAP is not responsible for the privacy practices or content of those websites. We encourage you to review their privacy policies separately.'],
    },
    {
        id: 'contact-us',
        title: 'Contact Us',
        blocks: ['If you have questions about this Privacy Policy or our data handling practices, please contact us:'],
    },
]
