"use client";

import { useTheme } from "@/lib/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeTransitionOverlay() {
    const { isTransitioning, theme } = useTheme();
    // In light mode, the theme is 'light', so we want a white overlay.
    // In dark mode, 'dark', black overlay.
    // NOTE: isTransitioning happens *before* and *during* the toggle.
    // If we are toggling TO light (current is dark), this component sees 'dark' initially, then 'light'.
    // To enable a smooth "wipe" that matches the TARGET theme, we usually rely on the context update speed.
    // However, the simplest interpretation of the user request is: "If I am in light mode, show light loader."
    
    // So we just style based on current theme.
    const isDark = theme === 'dark';

    return (
        <AnimatePresence>
            {isTransitioning && (
                <motion.div
                    className={`fixed inset-0 z-[100] flex items-center justify-center cursor-wait ${isDark ? 'bg-black' : 'bg-white'}`}
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={{ clipPath: "inset(0 0 0 0)" }}
                    exit={{ clipPath: "inset(0 0 0 100%)" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                    {/* Grid Background */}
                    <div className={`absolute inset-0 opacity-20 bg-[size:20px_20px] ${
                        isDark 
                        ? 'bg-[linear-gradient(rgba(0,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.1)_1px,transparent_1px)]' 
                        : 'bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)]'
                    }`} />
                    
                    {/* Noise Overlay */}


                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center gap-4">
                         <div className="w-16 h-16 border-4 border-t-accent border-r-transparent border-b-accent border-l-transparent rounded-full animate-spin" />
                         <div className="flex flex-col items-center">
                            <span className="font-mono text-sm font-black tracking-widest uppercase animate-pulse text-accent">
                                System_Reboot
                            </span>
                             <span className="font-mono text-xs text-accent tracking-[0.5em] uppercase mt-2">
                                Calibrating_Optics...
                            </span>
                         </div>
                    </div>
                    
                    {/* Top/Bottom Bars */}
                    <div className="absolute top-0 left-0 right-0 h-2 bg-accent/50" />
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-accent/50" />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
