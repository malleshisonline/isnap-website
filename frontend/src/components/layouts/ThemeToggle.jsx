import { useState,useContext,useEffect,createContext } from 'react';
import { Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const ThemeContext = createContext({ theme: "light", toggle: () => { } });

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("isnap-theme") === "dark" ? "dark" : "light";
        } catch { /* Theme switching still works when storage is unavailable. */ }
        return "light";
    });

    useEffect(() => {
        document.documentElement.classList.toggle("light", theme === "light");
        document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);

    function toggle() {
        const next = theme === "dark" ? "light" : "dark";
        document.documentElement.classList.toggle("light", next === "light");
        document.documentElement.classList.toggle("dark", next === "dark");
        setTheme(next);
        try { localStorage.setItem("isnap-theme", next); } catch { /* Storage is optional. */ }
    }

    return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

const ThemeToggle = () => {

    const { theme, toggle } = useContext(ThemeContext);
    const label = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
    return (
        <Button type="button" variant="ghost" size="icon" onClick={toggle}
            aria-label={label} title={label} className="size-10 shrink-0 rounded-md text-foreground hover:bg-secondary">
            {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </Button>
    )
}

export default ThemeToggle
