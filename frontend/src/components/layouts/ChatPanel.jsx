import { useEffect, useRef, useState } from 'react'
import { SendHorizontal, X } from 'lucide-react'
import AgentIcon from '@/components/layouts/AgentIcon'
import ChatEnquiry from '@/components/layouts/ChatEnquiry'
import ChatMessage, { Typing } from '@/components/layouts/ChatMessage'
import ChatOptions from '@/components/layouts/ChatOptions'
import { askAssistant, BOT_NAME, MAX_AI_ANSWERS, MAX_QUESTION, revealTime } from '@/lib/chat'
import { optionsFor } from '@/lib/chat-menu'

// Short pause with typing dots before a ready-made answer.
const TYPING_MS = 650

const errorText = (status) => status === 429
    ? 'You have sent many messages in a short time. Please wait a few minutes, or leave your details and our team will contact you.'
    : 'Sorry, I can’t answer right now. Please leave your details and our team will contact you.'

// next: which options follow the message (see chat-menu.js). skip: not sent to the AI.
const greeting = { role: 'assistant', content: 'Hi, welcome to iSnap. How can we help you sell online?', next: 'menu', skip: true }

const ChatPanel = ({ open, onClose }) => {
    const [messages, setMessages] = useState([greeting])
    const [chosen, setChosen] = useState('')
    const [question, setQuestion] = useState('')
    const [aiAnswers, setAiAnswers] = useState(0)
    const [waiting, setWaiting] = useState(false)
    // null when closed; otherwise the service to select in the form ('' for none).
    const [enquiry, setEnquiry] = useState(null)
    const closeRef = useRef(null)
    const logRef = useRef(null)
    const timerRef = useRef(0)
    const enquiryOpen = enquiry !== null
    const latest = messages.at(-1)
    const limitReached = aiAnswers >= MAX_AI_ANSWERS

    useEffect(() => () => clearTimeout(timerRef.current), [])

    useEffect(() => {
        if (open) closeRef.current.focus()
    }, [open])

    useEffect(() => {
        if (!open || enquiryOpen) return
        // Brings the latest exchange to the top, so a long answer is read from its first line.
        const start = [...logRef.current.querySelectorAll('[data-start]')].at(-1)
        logRef.current.scrollTo({ top: (start?.offsetTop ?? 0) - 16, behavior: 'smooth' })
    }, [messages, waiting, open, enquiryOpen])

    const add = (...items) => setMessages((current) => [...current, ...items])

    const choose = ({ label, reply, next, title, icon }) => {
        setChosen(label)
        add({ role: 'user', content: label })
        setWaiting(true)
        logRef.current.focus()
        timerRef.current = setTimeout(() => {
            add({ role: 'assistant', content: reply, next, title, icon })
            setWaiting(false)
        }, TYPING_MS)
    }

    const ask = async (event) => {
        event.preventDefault()
        const content = question.trim()
        if (!content || waiting || limitReached) return

        const history = [...messages, { role: 'user', content }]
        setMessages(history)
        setQuestion('')
        setWaiting(true)
        try {
            const reply = await askAssistant(history)
            setAiAnswers((count) => count + 1)
            add({ role: 'assistant', content: reply, next: 'ai' })
            if (aiAnswers + 1 >= MAX_AI_ANSWERS) {
                add({ role: 'assistant', content: 'Our team can help you better from here. Leave your details and we will contact you, or choose a topic from the main menu.', next: 'ai', skip: true })
            }
        } catch (error) {
            add({ role: 'assistant', content: errorText(error.status), next: 'ai', skip: true })
        } finally {
            setWaiting(false)
        }
    }

    const enquirySent = (name) => {
        setEnquiry(null)
        add({ role: 'assistant', content: `Thank you, ${name}. Your details have been saved, and our team will reach you soon.\nIs there anything else we can assist you with?`, next: 'end', skip: true, start: true })
    }

    return (
        <section
            hidden={!open}
            role="dialog"
            aria-labelledby="chat-title"
            onKeyDown={(event) => event.key === 'Escape' && onClose()}
            className="chat-in fixed inset-x-3 bottom-3 z-[90] h-[min(640px,calc(100dvh-1.5rem))] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_24px_60px_-20px_rgba(11,11,11,0.45)] sm:left-auto sm:right-6 sm:bottom-6 sm:h-[min(640px,calc(100dvh-7.5rem))] sm:w-[400px]"
        >
            <div className="flex h-full flex-col">
                <header className="flex items-center gap-3 bg-[#0b0b0b] py-3.5 pl-4 pr-2 text-white">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lime"><AgentIcon className="size-8" /></span>
                    <div className="flex-1">
                        <h2 id="chat-title" className="text-base font-bold tracking-tight">{BOT_NAME}</h2>
                        <p className="text-xs text-white/75">AI assistant. Please confirm key details.</p>
                    </div>
                    <button ref={closeRef} type="button" aria-label="Close chat" onClick={onClose} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lime">
                        <X aria-hidden="true" className="size-5" />
                    </button>
                </header>

                {enquiryOpen ? (
                    <ChatEnquiry service={enquiry} onCancel={() => setEnquiry(null)} onSent={enquirySent} />
                ) : (
                    <>
                        <div ref={logRef} role="log" aria-label="Conversation" tabIndex={0} className="relative min-h-0 flex-1 space-y-3.5 overflow-y-auto overscroll-contain bg-linear-to-b from-[#f1f9e3] to-[#fbfdf7] px-4 py-4 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lime">
                            {messages.map((message, index) => (
                                <div key={index} data-start={message.role === 'user' || message.start ? '' : undefined}>
                                    <ChatMessage message={message} animate={index === messages.length - 1} />
                                </div>
                            ))}
                            {waiting
                                ? <Typing />
                                : <ChatOptions key={messages.length} options={optionsFor(latest.next, chosen)} delay={revealTime(latest.content)} onChoose={choose} onEnquiry={setEnquiry} onClose={onClose} />}
                        </div>

                        {!limitReached && (
                            <form onSubmit={ask} className="flex items-center gap-2 border-t border-black/[0.07] bg-white p-3">
                                <label htmlFor="chat-question" className="sr-only">Your question</label>
                                <input
                                    id="chat-question"
                                    value={question}
                                    onChange={(event) => setQuestion(event.target.value)}
                                    maxLength={MAX_QUESTION}
                                    autoComplete="off"
                                    placeholder="Or type your question"
                                    className="h-11 min-w-0 flex-1 rounded-full border border-transparent bg-stone-100 px-4 text-base text-[#0b0b0b] placeholder:text-stone-500 focus-visible:border-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime/40 sm:text-sm"
                                />
                                <button type="submit" aria-label="Send" disabled={waiting || !question.trim()} className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-[#0b0b0b] hover:bg-lime/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b0b0b] disabled:opacity-50">
                                    <SendHorizontal aria-hidden="true" className="size-5" />
                                </button>
                            </form>
                        )}
                    </>
                )}
            </div>
        </section>
    )
}

export default ChatPanel
