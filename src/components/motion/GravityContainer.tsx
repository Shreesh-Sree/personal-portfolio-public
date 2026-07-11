"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { useSimplifiedMotion } from "@/lib/hooks/useDeviceCapabilities";
import { SCROLL_CONFIG, SPRING_CONFIG } from "@/lib/motion/config";

interface GravityContainerProps {
    children: ReactNode;
    /** Resistance level: 'light' | 'medium' | 'heavy' | 'anchored' */
    resistance?: keyof typeof SCROLL_CONFIG.resistanceLevels;
    /** Custom resistance value (0-1) */
    customResistance?: number;
    /** Additional className */
    className?: string;
}

/**
 * GravityContainer - A scroll-resistant wrapper that lags behind scroll
 * Elements inside feel like they have mass and resist being moved
 * Runs on ALL devices - no mobile compromises
 */
export function GravityContainer({
    children,
    resistance = "medium",
    customResistance,
    className = "",
}: GravityContainerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const simplifiedMotion = useSimplifiedMotion();

    // Get scroll progress relative to the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Calculate resistance value
    const resistanceValue = customResistance ?? SCROLL_CONFIG.resistanceLevels[resistance];

    // Calculate the offset based on scroll position and resistance
    // Higher resistance = more lag behind scroll
    const rawY = useTransform(
        scrollYProgress,
        [0, 1],
        [50 * resistanceValue, -50 * resistanceValue]
    );

    // Apply spring physics to the movement
    const y = useSpring(rawY, {
        stiffness: SPRING_CONFIG.gentle.stiffness,
        damping: SPRING_CONFIG.gentle.damping,
        mass: SPRING_CONFIG.gentle.mass * (1 + resistanceValue),
    });

    // Only disable for reduced motion preference or simplified motion (mobile/low-end)
    const shouldAnimate = !reducedMotion && !simplifiedMotion;

    return (
        <motion.div
            ref={containerRef}
            className={`gravity-resist relative ${className}`}
            style={shouldAnimate ? { y } : undefined}
        >
            {children}
        </motion.div>
    );
}
