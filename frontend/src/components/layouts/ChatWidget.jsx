import { motion, useReducedMotion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { contactDetails } from '@/lib/Contact'

const WA_MESSAGE = 'Hi iSnap, I want to sell my products online.'
const chatHref = `${contactDetails.whatsappHref}?text=${encodeURIComponent(WA_MESSAGE)}`

const ChatWidget = () => {
    const reduce = useReducedMotion()

    return (
        <div className="fixed bottom-5 right-5 z-[90] sm:bottom-6 sm:right-6"
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
            <div className="relative">
                {!reduce && (
                    <motion.span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25D366]"
                        animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }} />
                )}
                <a href={chatHref} target="_blank" rel="noopener noreferrer"
                    aria-label="Chat with iSnap on WhatsApp (opens in a new tab)"
                    className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(20,120,60,.4)] ring-4 ring-background/70 transition-transform hover:scale-105 active:scale-95 motion-reduce:transition-none sm:size-16">
                    <FaWhatsapp aria-hidden="true" className="size-8 sm:size-9" />
                </a>
            </div>
        </div>
    )
}

export default ChatWidget
