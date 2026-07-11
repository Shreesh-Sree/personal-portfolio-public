"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";

interface BreachLineProps {
    /** Duration of the scan animation in seconds */
    duration?: number;
    /** Callback when animation completes */
    onComplete?: () => void;
    /** Color of the breach line */
    color?: string;
}

export default function BreachLine({
    duration = 2.5,
    onComplete,
    color = "var(--accent-primary)"
}: BreachLineProps) {
    const reducedMotion = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    
    // Spring-based progress for smooth animation
    const progress = useSpring(0, {
        stiffness: 30,
        damping: 25,
        mass: 1
    });
    
    // Transform progress to CSS percentage
    const x = useTransform(progress, [0, 1], ["0%", "100%"]);
    
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
        
        // Start animation after a brief delay
        const timer = setTimeout(() => {
            progress.set(1);
        }, 200);
        
        // Trigger onComplete after animation
        const completeTimer = setTimeout(() => {
            onComplete?.();
        }, duration * 1000 + 400);
        
        return () => {
            clearTimeout(timer);
            clearTimeout(completeTimer);
        };
    }, [progress, duration, onComplete]);
    
    // Expose progress as CSS custom property
    useEffect(() => {
        if (!containerRef.current) return;
        
        const unsubscribe = progress.on("change", (v) => {
            document.documentElement.style.setProperty("--breach-progress", `${v * 100}%`);
        });

        return unsubscribe;
    }, [progress]);

    // Handle reduced motion effect
    useEffect(() => {
        if (reducedMotion) {
            document.documentElement.style.setProperty("--breach-progress", "100%");
            onComplete?.();
        }
    }, [reducedMotion, onComplete]);
    
    if (reducedMotion) {
        return null;
    }

    if (!mounted) return null;
    
    return (
        <div 
            ref={containerRef}
            className="fixed inset-0 pointer-events-none z-50"
            aria-hidden="true"
        >
            {/* The breach line */}
            <motion.div
                className="absolute top-0 bottom-0 w-[2px]"
                style={{ 
                    x,
                    background: `linear-gradient(
                        to bottom,
                        transparent 0%,
                        ${color} 15%,
                        ${color} 85%,
                        transparent 100%
                    )`,
                    boxShadow: `
                        0 0 20px ${color},
                        0 0 40px ${color},
                        0 0 60px rgba(193, 95, 60, 0.3)
                    `
                }}
            />
            
            {/* Glow trail */}
            <motion.div
                className="absolute top-0 bottom-0 w-[100px] opacity-20"
                style={{ 
                    x,
                    background: `linear-gradient(
                        to right,
                        ${color} 0%,
                        transparent 100%
                    )`,
                    marginLeft: "-100px"
                }}
            />
        </div>
    );
}

// CSS clip utility for elements that reveal with the breach
export function useBreachReveal() {
    const [progress, setProgress] = useState(0);
    
    useEffect(() => {
        const observer = () => {
            const value = getComputedStyle(document.documentElement)
                .getPropertyValue("--breach-progress")
                .trim();
            setProgress(parseFloat(value) || 0);
        };
        
        // Poll for changes (CSS custom properties don't fire events)
        const interval = setInterval(observer, 16);
        return () => clearInterval(interval);
    }, []);
    
    return progress;
}
