"use client";

import { useTheme } from '@/lib/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useEffect, useState } from 'react';

/**
 * Renders a theme toggle button that switches between dark and light modes with animated icons and visual indicators.
 *
 * The button shows a small colored status dot, a mono uppercase label ("DARK_MODE" or "LITE_MODE"), and an animated Sun/Moon icon.
 * It waits until the component mounts to avoid SSR mismatches and invokes the theme toggle handler when clicked.
 *
 * @returns A themed toggle button element that reflects the current theme and toggles it when clicked, or `null` before client mount.
 */
export default function SkyToggle() {
    const { theme, toggleTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const isDark = theme === 'dark';

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <button
            onClick={toggleTheme}
            className="group relative flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-accent/50 transition-all duration-300 overflow-hidden"
            aria-label="Toggle Theme"
        >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            
            {/* Status Indicator */}
            <div className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]' : 'bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.5)]'}`} />
            
            {/* Text Label */}
            <span className="font-mono text-[10px] tracking-widest uppercase text-black dark:text-white/60 group-hover:text-accent transition-colors">
                {isDark ? "DARK_MODE" : "LITE_MODE"}
            </span>

            {/* Icon */}
            <div className="relative w-4 h-4 ml-1">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={isDark ? "dark" : "light"}
                        initial={{ scale: 0, rotate: -180, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        exit={{ scale: 0, rotate: 180, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "backOut" }}
                        className="absolute inset-0"
                    >
                        {isDark ? (
                            <Moon className="w-full h-full text-blue-400 fill-blue-400/20" />
                        ) : (
                            <Sun className="w-full h-full text-yellow-400 fill-yellow-400/20" />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
            
             {/* Tech Corners Removed */}
        </button>
    );
}