import { Link, useLocation, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import ComingSoon from '@/components/layouts/ComingSoon'
import { companyLinks, mainLinks, services } from '@/lib/navigation'

// Placeholder for pages in the navigation that are not built yet.
const titles = Object.fromEntries([
    ...services.map((service) => [service.to, service.name]),
    ...companyLinks.map((link) => [link.to, link.name]),
    ...mainLinks.map((link) => [link.to, link.label]),
])

const ComingSoonPage = () => {
    const { pathname } = useLocation()
    const { slug } = useParams()
    const title = titles[pathname] ?? (slug ? slug.replace(/-/g, ' ') : 'This page')

    return (
        <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                <ComingSoon />
                <h1 className="mt-6 text-4xl font-bold capitalize leading-[1.1] tracking-tight text-[#0b0b0b] sm:text-5xl">{title}</h1>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
                    We are building this page. Until then, our team is happy to answer your questions.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Button asChild variant="brand" size="nav" className="text-white">
                        <Link to="/contact">Contact us</Link>
                    </Button>
                    <Button asChild variant="outline" size="nav">
                        <Link to="/">Back to home</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default ComingSoonPage
