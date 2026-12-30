// Calendly event link. Without it, audit buttons fall back to the Contact page.
export const CALENDLY_URL = import.meta.env.VITE_CALENDLY_URL

const OPEN_EVENT = 'isnap:open-booking'

export const openBooking = () => window.dispatchEvent(new Event(OPEN_EVENT))

export const onOpenBooking = (listener) => {
    window.addEventListener(OPEN_EVENT, listener)
    return () => window.removeEventListener(OPEN_EVENT, listener)
}
