"use client";

import { ReactNode, useRef, useState, useCallback, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { useDeviceCapabilities, useSimplifiedMotion } from "@/lib/hooks/useDeviceCapabilities";
import { CURSOR_CONFIG, SPRING_CONFIG } from "@/lib/motion/config";

interface MagneticElementProps {
    children: ReactNode;
    /** Strength of magnetic pull (0-1) */
    strength?: number;
    /** Radius of magnetic effect in pixels */
    radius?: number;
    /** Additional className */
    className?: string;
    /** Scale on hover */
    hoverScale?: number;
    /** Enable as prop for cursor detection */
    enableCursorEffect?: boolean;
}

/**
 * MagneticElement - Attracts cursor and moves with magnetic pull
 * Creates tactile, interactive hover states
 * 
 * HYDRATION FIX: Always renders motion.div to ensure consistent SSR/CSR output.
 * Motion effects are simply not applied when reducedMotion is true.
 */
export function MagneticElement({
    children,
    strength = CURSOR_CONFIG.magneticStrength,
    radius = CURSOR_CONFIG.magneticRadius,
    className = "",
    hoverScale = 1.02,
    enableCursorEffect = true,
}: MagneticElementProps) {
    const elementRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const simplifiedMotion = useSimplifiedMotion();
    const { hasTouch, isMobile } = useDeviceCapabilities();
    const [isHovered, setIsHovered] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    // Position values
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Apply spring physics
    const springX = useSpring(x, SPRING_CONFIG.snappy);
    const springY = useSpring(y, SPRING_CONFIG.snappy);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsMounted(true);
    }, []);

    // Optimization: Disable interactions on touch/mobile/simplified devices
    const isDisabled = reducedMotion || simplifiedMotion || hasTouch || isMobile;

    const handleMouseMove = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            // Only apply effects after mount and when not disabled
            if (!isMounted || isDisabled) return;

            const { clientX, clientY } = e;
            const { height, width, left, top } = e.currentTarget.getBoundingClientRect();

            const centerX = left + width / 2;
            const centerY = top + height / 2;

            const distanceX = clientX - centerX;
            const distanceY = clientY - centerY;
            const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

            if (distance < radius) {
                // Apply magnetic pull - element moves toward cursor
                x.set(distanceX * strength);
                y.set(distanceY * strength);
            }
        },
        [x, y, strength, radius, isDisabled, isMounted]
    );

    const handleMouseEnter = useCallback(() => {
        if (!isMounted || isDisabled) return;
        setIsHovered(true);
    }, [isMounted, isDisabled]);

    const handleMouseLeave = useCallback(() => {
        if (!isMounted || isDisabled) return;
        setIsHovered(false);
        // Reset to center
        x.set(0);
        y.set(0);
    }, [x, y, isMounted, isDisabled]);

    // HYDRATION FIX: Always render motion.div for consistent SSR/CSR output
    // Motion effects are disabled via static values when reducedMotion/simplifiedMotion is true
    return (
        <motion.div
            ref={elementRef}
            className={`magnetic ${className}`}
            style={{
                // Only apply spring transforms after mount
                x: isMounted && !isDisabled ? springX : 0,
                y: isMounted && !isDisabled ? springY : 0,
            }}
            animate={{
                scale: isMounted && !isDisabled && isHovered ? hoverScale : 1,
            }}
            transition={{
                scale: { type: "spring", ...SPRING_CONFIG.snappy },
            }}
            onMouseMove={isDisabled ? undefined : handleMouseMove}
            onMouseEnter={isDisabled ? undefined : handleMouseEnter}
            onMouseLeave={isDisabled ? undefined : handleMouseLeave}
            data-magnetic={enableCursorEffect}
        >
            {children}
        </motion.div>
    );
}

