// iSnap Assistant: a support agent with a headset, in the brand colours.
const AgentIcon = ({ className }) => (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className={className}>
        <path d="M24 10V6" stroke="#0b0b0b" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="4.5" r="2.75" fill="#0b0b0b" />
        <path d="M7.5 25v-1.5a16.5 16.5 0 0 1 33 0V25" stroke="#0b0b0b" strokeWidth="3" strokeLinecap="round" />
        <rect x="11" y="13" width="26" height="24" rx="10" fill="#fff" stroke="#0b0b0b" strokeWidth="2.5" />
        <rect x="15" y="18" width="18" height="11" rx="5.5" fill="#0b0b0b" />
        <circle cx="20" cy="23.5" r="2" fill="var(--lime)" />
        <circle cx="28" cy="23.5" r="2" fill="var(--lime)" />
        <path d="M21 32.5c1.8 1.2 4.2 1.2 6 0" stroke="#0b0b0b" strokeWidth="2" strokeLinecap="round" />
        <rect x="4" y="22" width="7" height="11" rx="3.5" fill="#0b0b0b" />
        <rect x="37" y="22" width="7" height="11" rx="3.5" fill="#0b0b0b" />
        <path d="M40.5 33c0 6-4.5 9-11 9.5" stroke="#0b0b0b" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="22" y="40" width="8.5" height="5" rx="2.5" fill="#0b0b0b" />
    </svg>
)

export default AgentIcon
