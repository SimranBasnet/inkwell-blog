import {  createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

const THEME_KEY = 'inkwell_theme';

export const ThemeProvider = ({ children}) => {
    const [ isDark , setIsDark ] = useState(
        () => localStorage.getItem(THEME_KEY) === 'dark');
    
        useEffect (() => {
            document.body.classList.toggle ('dark' , isDark);
            localStorage.setItem(THEME_KEY , isDark? 'dark' : 'light');
        },[isDark]);

        const toggleTheme = () => setIsDark ((prev) => !prev);

            return(
                <ThemeContext.Provider value= {{ isDark , toggleTheme }}>
                    {children}
                </ThemeContext.Provider>
            );
        };
export const useTheme = () => {
    const ctx = useContext(ThemeContext);
    if(!ctx) throw new Error ('useTheme must be used inside ThemeProvider');
    return ctx;
}

