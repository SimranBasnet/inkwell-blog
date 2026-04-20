import { useEffect, useState } from "react"

const THEME_KEY = 'inkwell_theme';

const useTheme = () => {
    const [isDark , setIsDark] = useState(
        () => localStorage.getItem(THEME_KEY) == 'dark'
    );

    useEffect (() => {
        document.body.classList.toggle( 'dark' , isDark);
        localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } , [isDark]);

    const toggleTheme = ()  => setIsDark ((prev) => !prev);

    return { isDark , toggleTheme};
};

export { useTheme as default} from '../context/ThemeContext';