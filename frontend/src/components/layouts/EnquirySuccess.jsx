import { useEffect, useRef } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const EnquirySuccess = ({ name, onReset, className = '' }) => {
    const heading = useRef(null)

    // The form is replaced, so move focus here for keyboard and screen-reader users.
    useEffect(() => {
        heading.current?.focus()
    }, [])

    return (
        <div className={`flex flex-col items-center justify-center text-center ${className}`}>
            <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-lime text-lime-foreground ring-8 ring-lime/20">
                <Check className="size-8" strokeWidth={3} />
            </span>
            <h2 ref={heading} tabIndex={-1} className="mt-7 max-w-md scroll-mt-60 text-2xl font-bold leading-tight tracking-tight text-[#0b0b0b] outline-none wrap-anywhere sm:text-3xl">
                Thank you, {name}!
            </h2>
            <p className="mt-3 max-w-sm text-[15px] leading-7 text-muted-foreground">
                We’ve received your enquiry. Our team will review it and contact you by phone or email.
            </p>
            <Button type="button" variant="outline" size="nav" onClick={onReset} className="mt-7">
                Send another enquiry
            </Button>
        </div>
    )
}

export default EnquirySuccess
