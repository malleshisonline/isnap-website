import { Link } from 'react-router-dom'
import { CalendarDays, Mail } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import { CALENDLY_URL, openBooking } from '@/lib/booking'
import { whatsappHref } from '@/lib/chat'

const focusClass = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b]'
const cardClass = `rounded-2xl border border-black/[0.08] bg-white text-[13px] font-semibold leading-[1.35] text-[#0b0b0b] shadow-[0_6px_16px_-12px_rgba(60,90,20,0.6)] transition-colors hover:border-lime hover:bg-[#fbfef6] ${focusClass}`
const contactClass = `flex h-full w-full flex-col items-center gap-2 px-1.5 py-3 text-center ${cardClass}`

const IconTile = ({ icon: Icon, solid }) => (
    <span className={`grid size-8 shrink-0 place-items-center rounded-xl ${solid ? 'bg-lime' : 'bg-[#eef8dc]'}`}><Icon aria-hidden="true" className="size-4" /></span>
)

// The choices under the latest message (see chat-menu.js).
const ChatOptions = ({ options: { topics = [], contact, interestedIn, links = [] }, delay, onChoose, onEnquiry, onClose }) => (
    <div role="group" aria-label="Choose an option" className="chat-in space-y-2.5" style={{ '--chat-delay': `${delay}ms` }}>
        {topics.length > 0 && (
            <ul className="grid grid-cols-2 gap-2">
                {topics.map((option) => (
                    <li key={option.label} className="last:odd:col-span-2">
                        <button type="button" onClick={() => onChoose(option)} className={`flex h-full w-full items-center gap-2.5 p-2.5 text-left ${cardClass}`}>
                            <IconTile icon={option.icon} />{option.label}
                        </button>
                    </li>
                ))}
            </ul>
        )}

        {contact && (
            <ul className="grid grid-cols-3 gap-2">
                <li>
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={contactClass}>
                        <IconTile icon={FaWhatsapp} solid /><span>Talk to an Expert<span className="sr-only"> on WhatsApp (opens in a new tab)</span></span>
                    </a>
                </li>
                <li>
                    {CALENDLY_URL
                        ? <button type="button" aria-haspopup="dialog" onClick={openBooking} className={`cursor-pointer ${contactClass}`}><IconTile icon={CalendarDays} solid />Book a Demo</button>
                        : <Link to="/contact" onClick={onClose} className={contactClass}><IconTile icon={CalendarDays} solid />Book a Demo</Link>}
                </li>
                <li>
                    <button type="button" onClick={() => onEnquiry('')} className={contactClass}><IconTile icon={Mail} solid />Send an enquiry</button>
                </li>
            </ul>
        )}

        {interestedIn && <Button type="button" variant="brand" size="nav" className="w-full" onClick={() => onEnquiry(interestedIn)}>Yes, contact me</Button>}

        {links.length > 0 && (
            <div className="flex flex-wrap gap-2">
                {links.map((option) => (
                    <button key={option.label} type="button" onClick={() => onChoose(option)} className={`min-h-9 rounded-full border border-black/15 bg-white px-4 text-[13px] font-semibold text-[#0b0b0b] hover:border-lime ${focusClass}`}>{option.label}</button>
                ))}
            </div>
        )}
    </div>
)

export default ChatOptions
