import { contactDetails } from '@/lib/Contact'

export const BOT_NAME = 'iSnap Assistant'
export const MAX_QUESTION = 500
// Typed questions answered by the AI in one conversation. After that the chat offers the team, which saves credits.
export const MAX_AI_ANSWERS = 8

// How long an answer takes to appear word by word, so the options can follow it.
export const revealTime = (content) => Math.min(content.split(/\s+/).length * 28, 1400)

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '')
// Only the latest messages are sent, to keep each answer cheap. The backend accepts 10 KB per request.
const MAX_BYTES = 8000
const MAX_MESSAGES = 7

export const whatsappHref = `${contactDetails.whatsappHref}?text=${encodeURIComponent('Hi iSnap, I want to sell my products online.')}`

const post = async (path, body) => {
    if (!API_URL) throw new Error('VITE_API_URL is not set')
    const response = await fetch(`${API_URL}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(45000),
    })
    if (!response.ok) throw Object.assign(new Error(`${path} failed`), { status: response.status })
    return response.json()
}

// Keeps the latest messages that fit, starting with one from the visitor.
export const recentMessages = (messages) => {
    let recent = messages.filter(({ skip }) => !skip).map(({ role, content }) => ({ role, content })).slice(-MAX_MESSAGES)
    const tooBig = () => new TextEncoder().encode(JSON.stringify({ messages: recent })).length > MAX_BYTES
    while (recent.length > 1 && (recent[0].role !== 'user' || tooBig())) recent = recent.slice(1)
    return recent
}

export const askAssistant = async (messages) => (await post('/api/chat', { messages: recentMessages(messages) })).reply

// Saved with the Contact page enquiries, so WMT receives both. The backend needs a message.
export const sendEnquiry = ({ service, ...contact }) => post('/api/contacts', {
    ...contact,
    message: `Website chat enquiry. Interested in: ${service || 'Not sure yet'}`,
})
