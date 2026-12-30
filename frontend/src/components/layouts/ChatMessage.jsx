import { Check } from 'lucide-react'
import AgentIcon from '@/components/layouts/AgentIcon'
import { BOT_NAME, revealTime } from '@/lib/chat'

// Splits an answer into paragraphs and lists. Lines starting with "- " are list items.
const answerBlocks = (content) => content.split('\n').map((line) => line.trim()).filter(Boolean).reduce((blocks, line) => {
    const item = line.match(/^[-•*]\s+(.+)/)?.[1]
    if (!item) return [...blocks, line]
    const last = blocks.at(-1)
    return Array.isArray(last) ? [...blocks.slice(0, -1), [...last, item]] : [...blocks, [item]]
}, [])

const Avatar = () => <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime"><AgentIcon className="size-6" /></span>

const BotRow = ({ children }) => (
    <div className="chat-in flex items-end gap-2">
        <Avatar />
        <div className="min-w-0 max-w-[85%] rounded-2xl rounded-bl-md border border-black/[0.06] bg-white px-3.5 py-3 text-sm leading-6 text-[#0b0b0b] shadow-[0_8px_20px_-16px_rgba(60,90,20,0.7)]">{children}</div>
    </div>
)

export const Typing = () => (
    <BotRow>
        <span className="sr-only">{BOT_NAME} is typing</span>
        <span aria-hidden="true" className="flex h-5 items-center gap-1.5">
            {[0, 1, 2].map((dot) => <span key={dot} className="chat-dot size-2 rounded-full bg-[#0b0b0b]" style={{ '--chat-delay': `${dot * 0.18}s` }} />)}
        </span>
    </BotRow>
)

// animate: the words appear one after another. Used only for the latest answer.
const ChatMessage = ({ message: { role, content, title, icon: Icon }, animate }) => {
    if (role === 'user') {
        return (
            <p className="chat-in ml-auto w-fit max-w-[80%] break-words rounded-2xl rounded-br-md bg-lime px-3.5 py-2.5 text-sm font-medium leading-6 text-[#0b0b0b]">
                <span className="sr-only">You: </span>{content}
            </p>
        )
    }

    const step = revealTime(content) / content.split(/\s+/).length
    const delay = (count) => ({ '--chat-delay': `${Math.round(count * step)}ms` })
    let shown = 0
    const words = (text) => {
        if (!animate) return text
        return text.split(/\s+/).map((word, index) => <span key={index} className="chat-word" style={delay(shown++)}>{index > 0 && ' '}{word}</span>)
    }

    return (
        <BotRow>
            <span className="sr-only">{BOT_NAME}: </span>
            {title && (
                <h3 className="mb-2.5 flex items-center gap-2.5 border-b border-black/[0.07] pb-2.5 text-[15px] font-bold leading-snug">
                    <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[#eef8dc]"><Icon aria-hidden="true" className="size-4" /></span>{title}
                </h3>
            )}
            <div className="space-y-2.5 break-words">
                {answerBlocks(content).map((block, index) => Array.isArray(block) ? (
                    <ul key={index} className="space-y-2">
                        {block.map((item) => (
                            <li key={item} className="flex gap-2.5 leading-5">
                                <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center rounded-full bg-lime ${animate ? 'chat-word' : ''}`} style={delay(shown)}><Check className="size-3" strokeWidth={3} /></span>
                                <span>{words(item)}</span>
                            </li>
                        ))}
                    </ul>
                ) : <p key={index}>{words(block)}</p>)}
            </div>
        </BotRow>
    )
}

export default ChatMessage
