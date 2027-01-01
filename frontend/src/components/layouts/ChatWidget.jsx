import { lazy, Suspense, useRef, useState } from 'react'
import AgentIcon from '@/components/layouts/AgentIcon'
import { BOT_NAME } from '@/lib/chat'

const ChatPanel = lazy(() => import('@/components/layouts/ChatPanel'))

const ChatWidget = () => {
    const [open, setOpen] = useState(false)
    // Stays loaded after the first opening, so the conversation is kept between pages.
    const [started, setStarted] = useState(false)
    const buttonRef = useRef(null)

    const show = () => {
        setStarted(true)
        setOpen(true)
    }
    const hide = () => {
        setOpen(false)
        requestAnimationFrame(() => buttonRef.current?.focus())
    }

    return (
        <>
            {started && (
                <Suspense fallback={null}>
                    <ChatPanel open={open} onClose={hide} />
                </Suspense>
            )}
            <div className={`fixed bottom-5 right-5 z-[90] sm:bottom-6 sm:right-6 ${open ? 'hidden' : ''}`}
                style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={show}
                    aria-haspopup="dialog"
                    aria-expanded={open}
                    aria-label={`Chat with ${BOT_NAME}`}
                    className="grid size-14 cursor-pointer place-items-center rounded-full bg-lime text-[#0b0b0b] shadow-[0_10px_30px_rgba(60,90,20,.35)] ring-4 ring-background/70 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b0b0b] active:scale-95 motion-reduce:transition-none sm:size-16"
                >
                    <AgentIcon className="size-10 sm:size-12" />
                </button>
            </div>
        </>
    )
}

export default ChatWidget
