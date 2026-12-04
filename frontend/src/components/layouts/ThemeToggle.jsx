import { Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from './theme-context';

const ThemeToggle = () => {

    const { theme, toggle } = useTheme();
    const label = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
    return (
        <Button type="button" variant="ghost" size="icon" onClick={toggle}
            aria-label={label} title={label} className="size-10 shrink-0 rounded-md text-foreground hover:bg-secondary">
            {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </Button>
    )
}

export default ThemeToggle
