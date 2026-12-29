import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

// Google Calendar booking page; falls back to the Contact page until VITE_BOOKING_URL is set.
const BOOKING_URL = import.meta.env.VITE_BOOKING_URL

const AuditButton = ({ className, onClick, children = 'Book a free marketplace audit' }) => (
    <Button asChild variant="brand" size="nav" className={className}>
        {BOOKING_URL ? (
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={onClick}>
                {children}
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
        ) : (
            <Link to="/contact" onClick={onClick}>
                {children}
            </Link>
        )}
    </Button>
)

export default AuditButton
