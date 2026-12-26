import { Link } from 'react-router-dom'
import { useTheme } from './theme-context'
import darkLogo from '@/assets/isnap-logo.webp'
import lightLogo from '@/assets/isnap-logo-light.webp'

// Static iSnap logo. Uses the supplied assets as-is (no recolouring or animation).
// `onDark` forces the light version for dark surfaces such as the header.
const BrandLogo = ({ onDark = false, className = '' }) => {
    const { theme } = useTheme()
    const useLight = onDark || theme === 'dark'

    return (
        <Link to="/" aria-label="iSnap home" className={`inline-flex shrink-0 items-center ${className}`}>
            <img
                src={useLight ? lightLogo : darkLogo}
                alt="iSnap"
                width={480}
                height={177}
                className="h-10 w-auto lg:h-11"
            />
        </Link>
    )
}

export default BrandLogo
