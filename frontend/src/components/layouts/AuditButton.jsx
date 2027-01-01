import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { CALENDLY_URL, openBooking } from '@/lib/booking'
import { cn } from '@/lib/utils'

const AuditButton = ({ className, onClick, children = 'Book a free marketplace audit' }) => {
    if (!CALENDLY_URL) {
        return (
            <Button asChild variant="brand" size="nav" className={className}>
                <Link to="/contact" onClick={onClick}>{children}</Link>
            </Button>
        )
    }

    const handleClick = () => {
        onClick?.()
        openBooking()
    }

    return (
        <Button type="button" variant="brand" size="nav" className={cn('cursor-pointer', className)} aria-haspopup="dialog" onClick={handleClick}>
            {children}
        </Button>
    )
}

export default AuditButton
