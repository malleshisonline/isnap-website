import { useEffect, useState } from 'react'

const STEP_MS = 1800

// Moves a highlight through the steps.
export const useStep = (count) => {
    const [active, setActive] = useState(0)
    useEffect(() => {
        const timer = setInterval(() => setActive((index) => (index + 1) % count), STEP_MS)
        return () => clearInterval(timer)
    }, [count])
    return active
}
