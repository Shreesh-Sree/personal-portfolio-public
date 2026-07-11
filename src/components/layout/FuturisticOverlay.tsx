"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";

export function FuturisticOverlay() {
    const reducedMotion = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    const [isMobile, setIsMobile] = useState(true);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
        const checkMobile = () => setIsMobile(window.innerWidth < 1024 || 'ontouchstart' in window);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    if (!mounted || reducedMotion || isMobile) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-[90] overflow-hidden">
            {/* 1. Global Scanlines */}
            <div 
                className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
                style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, currentColor 2px, currentColor 4px)',
                    backgroundSize: '100% 4px'
                }}
            />

            {/* 2. Cinematic Noise */}
            <div 
                className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
                style={{ 
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` 
                }} 
            />

            {/* 3. Vignette */}
            <div 
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.15)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"
            />

            {/* 4. HUD Corners (Fixed) */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-black/10 dark:border-white/10" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-black/10 dark:border-white/10" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-black/10 dark:border-white/10" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-black/10 dark:border-white/10" />


        </div>
    );
}
