"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { useDeviceCapabilities } from "@/lib/hooks/useDeviceCapabilities";
import { SCROLL_CONFIG, SPRING_CONFIG } from "@/lib/motion/config";

interface ParallaxLayerProps {
    children: ReactNode;
    /** Depth level: 'far' | 'mid' | 'near' | 'foreground' */
    depth?: keyof typeof SCROLL_CONFIG.parallaxDepths;
    /** Custom speed multiplier (negative = opposite direction) */
    speed?: number;
    /** Direction of parallax movement */
    direction?: "vertical" | "horizontal";
    /** Additional className */
    className?: string;
    /** Enable 3D perspective effect */
    perspective?: boolean;
}

/**
 * ParallaxLayer - Creates depth through differential scroll speeds
 * MOBILE: Disabled completely - returns static div
 */
export function ParallaxLayer({
    children,
    depth = "mid",
    speed,
    direction = "vertical",
    className = "",
    perspective = false,
}: ParallaxLayerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const { isDesktop, isLowEnd } = useDeviceCapabilities();

    // MOBILE PERFORMANCE: Determine if we should skip effects
    const shouldSkip = reducedMotion || !isDesktop || isLowEnd;

    // Calculate speed multiplier
    const speedMultiplier = speed ?? SCROLL_CONFIG.parallaxDepths[depth];
    const range = 100 * speedMultiplier;

    // ALL hooks must be called unconditionally (React rules)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const rawValue = useTransform(
        scrollYProgress,
        [0, 1],
        [range, -range]
    );

    const smoothValue = useSpring(rawValue, {
        stiffness: SPRING_CONFIG.gentle.stiffness * 1.5,
        damping: SPRING_CONFIG.gentle.damping,
        mass: SPRING_CONFIG.gentle.mass,
    });

    const scale = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [1 - speedMultiplier * 0.1, 1, 1 + speedMultiplier * 0.1]
    );

    // HYDRATION FIX: Always render motion.div but conditionally apply transforms
    const isVertical = direction === "vertical";

    return (
        <motion.div
            ref={containerRef}
            className={`parallax-layer relative ${className}`}
            style={shouldSkip ? undefined : {
                y: isVertical ? smoothValue : 0,
                x: !isVertical ? smoothValue : 0,
                scale: perspective ? scale : 1,
                transformStyle: perspective ? "preserve-3d" : "flat",
            }}
        >
            {children}
        </motion.div>
    );
}

