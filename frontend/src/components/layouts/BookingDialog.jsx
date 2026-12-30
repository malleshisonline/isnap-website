import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { CALENDLY_URL, onOpenBooking } from '@/lib/booking'
import { contactDetails } from '@/lib/Contact'

// embed_domain and embed_type make Calendly send its booking events to this page.
const calendarSrc = () => {
    const url = new URL(CALENDLY_URL)
    url.searchParams.set('embed_domain', window.location.hostname)
    url.searchParams.set('embed_type', 'Inline')
    url.searchParams.set('hide_event_type_details', '1')
    return url.href
}

const BookingDialog = () => {
    const dialogRef = useRef(null)
    const [open, setOpen] = useState(false)
    const [loaded, setLoaded] = useState(false)
    const [booked, setBooked] = useState(false)

    useEffect(() => onOpenBooking(() => {
        setLoaded(false)
        setBooked(false)
        setOpen(true)
    }), [])

    useEffect(() => {
        if (!open) return undefined

        dialogRef.current.showModal()
        document.documentElement.style.overflow = 'hidden'

        const onMessage = ({ origin, data }) => {
            if (origin === 'https://calendly.com' && data?.event === 'calendly.event_scheduled') setBooked(true)
        }
        window.addEventListener('message', onMessage)

        return () => {
            document.documentElement.style.overflow = ''
            window.removeEventListener('message', onMessage)
        }
    }, [open])

    if (!CALENDLY_URL) return null

    const close = () => dialogRef.current.close()

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="booking-title"
            onClose={() => setOpen(false)}
            onClick={(event) => event.target === event.currentTarget && close()}
            className="m-auto h-[calc(100dvh-1.5rem)] max-h-[820px] w-[calc(100%-1.5rem)] max-w-[1040px] overflow-hidden rounded-2xl bg-white p-0 text-[#0b0b0b] shadow-xl backdrop:bg-black/60"
        >
            {open && (
                <div className="flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4 border-b border-black/[0.07] bg-[#f4fbe9] px-5 py-4 sm:px-6">
                        <div aria-live="polite">
                            <h2 id="booking-title" className="text-lg font-bold leading-snug tracking-tight sm:text-xl">
                                {booked ? 'Your call is booked' : 'Book a free marketplace audit'}
                            </h2>
                            <p className="mt-0.5 text-sm text-[#0b0b0b]/70">
                                {booked ? 'Thank you. Please check your email for the details.' : '30-minute video call. Choose a date and time that suits you.'}
                            </p>
                        </div>
                        <button
                            type="button"
                            aria-label="Close booking"
                            onClick={close}
                            className="-mr-2 grid size-10 shrink-0 place-items-center rounded-md hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#0b0b0b]"
                        >
                            <X aria-hidden="true" className="size-5" />
                        </button>
                    </div>

                    <div className="relative min-h-0 flex-1">
                        {!loaded && <p role="status" className="absolute inset-0 grid place-items-center text-sm text-[#0b0b0b]/70">Loading calendar…</p>}
                        <iframe
                            src={calendarSrc()}
                            title="Choose a time for your audit call"
                            onLoad={() => setLoaded(true)}
                            className="relative size-full border-0"
                        />
                    </div>

                    <p className="border-t border-black/[0.07] px-5 py-3 text-center text-xs text-[#0b0b0b]/70 sm:text-sm">
                        Calendar not loading? Call{' '}
                        <a href={contactDetails.phoneHref} className="whitespace-nowrap font-medium text-link underline underline-offset-2">{contactDetails.phoneDisplay}</a>
                        {' '}or{' '}
                        <a href={contactDetails.whatsappHref} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap font-medium text-link underline underline-offset-2">message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
                    </p>
                </div>
            )}
        </dialog>
    )
}

export default BookingDialog
