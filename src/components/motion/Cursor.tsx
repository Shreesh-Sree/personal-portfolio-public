"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
    const [isClient, setIsClient] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    
    // Mouse position
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Smooth spring animation for the main cursor (tight)
    const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    // Smooth trail spring (looser)
    const trailConfig = { damping: 30, stiffness: 200, mass: 1 };
    const trailXSpring = useSpring(cursorX, trailConfig);
    const trailYSpring = useSpring(cursorY, trailConfig);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsClient(true);
        // Check if device has a pointer (mouse) - excludes mobile/touch-only devices
        const hasPointer = window.matchMedia('(pointer: fine)').matches;
        setIsDesktop(hasPointer);
    }, []);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
    }, [cursorX, cursorY]);

    const handleTouchMove = useCallback((e: TouchEvent) => {
        if (e.touches.length > 0) {
            cursorX.set(e.touches[0].clientX);
            cursorY.set(e.touches[0].clientY);
        }
    }, [cursorX, cursorY]);

    const handleMouseOver = useCallback((e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (
            target.tagName === "A" ||
            target.tagName === "BUTTON" ||
            target.closest("a") ||
            target.closest("button") ||
            target.hasAttribute("data-cursor-hover")
        ) {
            setIsHovering(true);
        }
    }, []);

    const handleMouseOut = useCallback(() => {
        setIsHovering(false);
    }, []);

    const handleMouseDown = useCallback(() => {
        setIsClicking(true);
    }, []);

    const handleMouseUp = useCallback(() => {
        setIsClicking(false);
    }, []);

    useEffect(() => {
        if (!isClient) return;

        // Hide default cursor
        document.body.style.cursor = "none";

        window.addEventListener("mousemove", handleMouseMove);
        // Touch events are passive for performance
        window.addEventListener("touchmove", handleTouchMove, { passive: true });
        window.addEventListener("touchstart", handleTouchMove, { passive: true });
        window.addEventListener("mouseover", handleMouseOver);
        window.addEventListener("mouseout", handleMouseOut);
        window.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);
        window.addEventListener("touchstart", handleMouseDown, { passive: true });
        window.addEventListener("touchend", handleMouseUp);

        return () => {
            document.body.style.cursor = "";
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchstart", handleTouchMove);
            window.removeEventListener("mouseover", handleMouseOver);
            window.removeEventListener("mouseout", handleMouseOut);
            window.removeEventListener("mousedown", handleMouseDown);
            window.removeEventListener("mouseup", handleMouseUp);
            window.removeEventListener("touchstart", handleMouseDown);
            window.removeEventListener("touchend", handleMouseUp);
        };
    }, [isClient, handleMouseMove, handleTouchMove, handleMouseOver, handleMouseOut, handleMouseDown, handleMouseUp]);

    // Don't render on server or mobile devices
    if (!isClient || !isDesktop) {
        return null;
    }

    // Allow disabling cursor for testing
    if (typeof window !== 'undefined' && window.sessionStorage.getItem('DisableCursor')) {
        return null;
    }

    return (
        <>
            {/* Main Center Crosshair/Dot */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[999999]"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                }}
            >
                {/* Central Dot */}
                 <motion.div
                    className="absolute bg-white mix-blend-difference z-50 rounded-full pointer-events-none"
                    style={{
                        width: 4,
                        height: 4,
                        left: -2,
                        top: -2,
                    }}
                    animate={{
                        scale: isClicking ? 0.5 : 1,
                    }}
                />
            </motion.div>

            {/* Target Lock Ring (Trailing) */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[999998]"
                style={{
                    x: trailXSpring,
                    y: trailYSpring,
                }}
            >
                 <motion.div
                    className="absolute border border-accent/80 rounded-sm pointer-events-none" 
                    // rounded-sm for a more "tech" square look, or rounded-full for classic
                    style={{
                        width: 40,
                        height: 40,
                        left: -20,
                        top: -20,
                    }}
                    animate={{
                        scale: isHovering ? 1.5 : isClicking ? 0.8 : 1,
                        opacity: isClicking ? 1 : 0.6,
                        rotate: isHovering ? 45 : 0, 
                        borderColor: isHovering ? "var(--accent-primary)" : "rgba(255, 255, 255, 0.3)",
                        backgroundColor: isHovering ? "rgba(193, 95, 60, 0.05)" : "rgba(193, 95, 60, 0)",
                    }}
                    transition={{ type: "spring", damping: 25, stiffness: 250 }}
                >
                    {/* Targeting Corners (HUD Style) */}
                    <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-current pointer-events-none" />
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-current pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-current pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-current pointer-events-none" />
                    
                    {/* Data Readout */}
                     <AnimatePresence>
                        {isHovering && (
                            <motion.div
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 25 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="absolute top-1/2 -translate-y-1/2 left-full flex items-center gap-2 whitespace-nowrap pointer-events-none"
                            >
                                <div className="h-px w-4 bg-accent/50 pointer-events-none" />
                                <span className="text-[9px] font-mono text-accent font-bold tracking-widest bg-black/80 px-1 py-0.5 rounded pointer-events-none">
                                    TARGET_LOCK
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </>
    );
}
