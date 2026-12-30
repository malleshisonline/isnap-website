import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { serviceGroups } from '@/lib/navigation'

const CLOSE_DELAY_MS = 400
const focusClass = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]'
const textClass = 'rounded-sm text-[15px] font-medium leading-6 text-[#0b0b0b]/70 transition-colors hover:text-[#0b0b0b] xl:text-sm xl:leading-6 2xl:text-[15px]'
const linkClass = `block py-2 ${textClass} ${focusClass}`

// Two market branches joined by thin lines, each with its options listed below it.
const MarketTree = ({ markets, mobile, onNavigate }) => (
    <ul>
        {markets.map((market) => (
            <li
                key={market.name}
                className="relative pb-2 pl-6 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-black/30 first:before:top-3 last:pb-0 last:before:h-3 after:absolute after:left-0 after:top-3 after:h-px after:w-4 after:bg-black/30"
            >
                <p className="text-[15px] font-bold leading-6 text-[#0b0b0b] xl:text-sm xl:leading-6 2xl:text-[15px]">{market.name}</p>
                <ul>
                    {market.links.map((link) => (
                        <li key={link.to}>
                            <Link to={link.to} onClick={onNavigate} aria-label={link.title} className={`block whitespace-nowrap ${mobile ? 'py-2' : 'py-0.5'} ${textClass} ${focusClass}`}>{link.name}</Link>
                        </li>
                    ))}
                </ul>
            </li>
        ))}
    </ul>
)

const NestedService = ({ service, mobile, onNavigate }) => {
    const [open, setOpen] = useState(false)
    const timer = useRef(null)
    const treeId = `${service.slug}-markets`
    const Chevron = mobile ? ChevronDown : ChevronRight

    useEffect(() => () => clearTimeout(timer.current), [])

    // The short delay lets the pointer cross a neighbouring item on its way to the tree.
    const hover = (next) => (event) => {
        if (mobile || event.pointerType !== 'mouse') return
        clearTimeout(timer.current)
        if (next) setOpen(true)
        else timer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS)
    }

    return (
        <li
            className="relative"
            onPointerEnter={hover(true)}
            onPointerLeave={hover(false)}
            onBlur={(event) => { if (!mobile && !event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
        >
            <div className={`flex items-start ${mobile ? 'justify-between' : ''}`}>
                <Link to={service.to} onClick={onNavigate} className={`${linkClass} ${mobile ? '' : 'w-56 2xl:w-60'} ${open ? 'text-[#0b0b0b]' : ''}`}>{service.name}</Link>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={treeId}
                    aria-label={`National and international options for ${service.name}`}
                    onClick={() => setOpen((value) => !value)}
                    className={`grid h-10 w-8 shrink-0 place-items-center rounded-sm text-[#0b0b0b]/70 hover:text-[#0b0b0b] ${focusClass}`}
                >
                    <Chevron aria-hidden="true" className={`size-4 ${mobile && open ? 'rotate-180' : ''}`} />
                </button>
            </div>

            {/* Absolute on desktop: it uses the free space beside this group, so nothing moves or is covered. */}
            {open && (
                <div id={treeId} className={mobile ? 'pb-2 pl-4' : 'absolute left-[17.25rem] top-2 2xl:left-[19rem]'}>
                    <MarketTree markets={service.markets} mobile={mobile} onNavigate={onNavigate} />
                </div>
            )}
        </li>
    )
}

const ServicesMenu = ({ mobile = false, onNavigate }) => (
    <div className={mobile ? 'space-y-6' : 'mx-auto grid max-w-[1440px] grid-cols-[28.5rem_1fr_1fr] gap-6 px-6 pb-8 pt-7 min-[1400px]:gap-8 2xl:grid-cols-[30.5rem_1fr_1fr] 2xl:gap-10'}>
        {serviceGroups.map((group) => (
            <div key={group.name}>
                <p className="border-b border-black/10 pb-3 text-base font-bold text-[#0b0b0b]">{group.name}</p>
                <ul className={mobile ? 'mt-2' : 'mt-3 min-h-44'}>
                    {group.services.map((service) => (service.markets
                        ? <NestedService key={service.slug} service={service} mobile={mobile} onNavigate={onNavigate} />
                        : <li key={service.slug}><Link to={service.to} onClick={onNavigate} className={linkClass}>{service.name}</Link></li>
                    ))}
                </ul>
            </div>
        ))}
    </div>
)

export default ServicesMenu
