import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

// Google Calendar booking page; falls back to the Contact page until VITE_BOOKING_URL is set.
const BOOKING_URL = import.meta.env.VITE_BOOKING_URL

const AuditButton = ({ className, onClick }) => (
    <Button asChild variant="brand" size="nav" className={className}>
        {BOOKING_URL ? (
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={onClick}>
                Book a free marketplace audit
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
        ) : (
            <Link to="/contact" onClick={onClick}>
                Book a free marketplace audit
            </Link>
        )}
    </Button>
)

export default AuditButton
