"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
    isTransitioning: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>("dark");
    const [mounted, setMounted] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
        // Get theme from localStorage or system preference
        const savedTheme = localStorage.getItem("theme") as Theme | null;
        if (savedTheme) {
            setThemeState(savedTheme);
        }
    }, []);

    useEffect(() => {
        if (!mounted) return;

        const root = document.documentElement;
        if (theme === "light") {
            root.classList.add("light");
            root.classList.add("light-mode");
            root.classList.remove("dark");
        } else {
            root.classList.remove("light");
            root.classList.remove("light-mode");
            root.classList.add("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme, mounted]);

    const toggleTheme = () => {
        setThemeState((prev) => {
            const next = prev === "dark" ? "light" : "dark";
            return next;
        });
    };

    const toggleThemeWithTransition = async () => {
        if (isTransitioning) return;
        
        setIsTransitioning(true);
        
        // Wait for entrance animation (mid-point)
        await new Promise(resolve => setTimeout(resolve, 800));
        
        toggleTheme();
        
        // Wait for theme to apple
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // End transition (exit animation)
        setIsTransitioning(false);
    };

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme: toggleThemeWithTransition, setTheme, isTransitioning }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
