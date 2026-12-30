import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { sendEnquiry } from '@/lib/chat'
import { contactDetails } from '@/lib/Contact'
import { services } from '@/lib/navigation'

const fields = [
    { id: 'name', label: 'Name', autoComplete: 'name', required: true, maxLength: 120 },
    { id: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true, maxLength: 40 },
    { id: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true, maxLength: 254 },
    { id: 'business', label: 'Brand or company', autoComplete: 'organization', maxLength: 160 },
]

const fieldClass = 'mt-1 block w-full rounded-xl border border-black/15 bg-white px-3.5 text-base text-[#0b0b0b] focus-visible:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime/40 sm:text-sm'

const ChatEnquiry = ({ service, onCancel, onSent }) => {
    const [status, setStatus] = useState('')
    const firstField = useRef(null)

    useEffect(() => firstField.current.focus(), [])

    const submit = async (event) => {
        event.preventDefault()
        const enquiry = Object.fromEntries([...new FormData(event.currentTarget)].map(([key, value]) => [key, value.trim()]))
        setStatus('sending')
        try {
            await sendEnquiry(enquiry)
            onSent(enquiry.name)
        } catch {
            setStatus('error')
        }
    }

    return (
        <form onSubmit={submit} aria-labelledby="chat-enquiry-title" className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-linear-to-b from-[#f1f9e3] to-[#fbfdf7] px-4 py-5">
            <h3 id="chat-enquiry-title" className="text-lg font-bold tracking-tight text-[#0b0b0b]">Leave your details</h3>
            <p className="mt-0.5 text-sm text-[#0b0b0b]/70">Our team will contact you.</p>
            <div className="mt-3 space-y-3">
                {fields.map(({ id, label, required, type = 'text', ...rest }, index) => (
                    <label key={id} className="block text-xs font-semibold text-[#0b0b0b]">
                        {label}{required && ' *'}
                        <input ref={index === 0 ? firstField : undefined} name={id} type={type} required={required} className={`h-11 font-normal ${fieldClass}`} {...rest} />
                    </label>
                ))}
                <label className="block text-xs font-semibold text-[#0b0b0b]">
                    Service you are interested in
                    <select name="service" defaultValue={service} className={`h-11 font-normal ${fieldClass}`}>
                        <option value="">Not sure yet</option>
                        {services.map(({ name }) => <option key={name}>{name}</option>)}
                    </select>
                </label>
            </div>
            {status === 'error' && (
                <p role="alert" className="mt-3 text-sm text-destructive">
                    Couldn’t send your details. Please try again, or call <a className="font-semibold underline" href={contactDetails.phoneHref}>{contactDetails.phoneDisplay}</a>.
                </p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
                <Button type="submit" variant="brand" size="nav" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send details'}</Button>
                <Button type="button" variant="brandOutline" size="nav" onClick={onCancel}>Back to chat</Button>
            </div>
        </form>
    )
}

export default ChatEnquiry
