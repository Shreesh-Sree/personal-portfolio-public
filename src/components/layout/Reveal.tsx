"use client";

import { ReactNode, useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { useReducedMotion } from "../../lib/motion/ReducedMotionContext";
import { useSimplifiedMotion } from "@/lib/hooks/useDeviceCapabilities";
import { EASING, DURATION } from "../../lib/motion/config";

type RevealMode = "slide" | "fade" | "scale" | "stagger";
type RevealDirection = "up" | "down" | "left" | "right";

interface RevealProps {
    children: ReactNode;
    /** Animation mode */
    mode?: RevealMode;
    /** Direction for slide animations */
    direction?: RevealDirection;
    /** Delay before animation starts */
    delay?: number;
    /** Animation duration */
    duration?: number;
    /** Viewport threshold (0-1) for trigger */
    threshold?: number;
    /** Only animate once */
    once?: boolean;
    /** Additional className */
    className?: string;
    /** Whether to show immediately (useful for conditional reveals) */
    show?: boolean;
}

/**
 * Reveal content with a scroll-triggered animation using configurable modes, direction, timing, and device-aware fallbacks.
 *
 * @param mode - Animation mode: "slide", "fade", "scale", or "stagger". Defaults to "slide".
 * @param direction - Slide direction when mode is "slide": "up", "down", "left", or "right". Defaults to "up".
 * @param delay - Delay (seconds) before the animation or stagger children begin.
 * @param duration - Animation duration (seconds).
 * @param threshold - Fraction of the element's height that must enter the viewport to trigger the animation (e.g., 0.2).
 * @param once - If true, trigger the animation only once; if false, allow it to retrigger when the element re-enters view.
 * @param className - Additional CSS class applied to the wrapper element.
 * @param show - Optional override to force immediate reveal when true or hide when false; if undefined, viewport visibility and device motion preferences determine visibility.
 * @returns The animated container element that wraps the provided children.
 */
export function Reveal({
    children,
    mode = "slide",
    direction = "up",
    delay = 0,
    duration = DURATION.slow,
    threshold = 0.2,
    once = true,
    className = "",
    show,
}: RevealProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const simplifiedMotion = useSimplifiedMotion();
    const isInView = useInView(containerRef, {
        once: once, // Use prop configuration
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        margin: `-${threshold * 100}% 0px` as any,
    });

    // Use show prop if provided, otherwise use viewport detection
    // If simplified motion (mobile/low-end), show immediately to save observer/animation cost
    const shouldShow = simplifiedMotion || (show !== undefined ? show : isInView);

    // Get initial offset based on direction
    const getOffset = (): { x: number; y: number } => {
        switch (direction) {
            case "up":
                return { x: 0, y: 40 };
            case "down":
                return { x: 0, y: -40 };
            case "left":
                return { x: 40, y: 0 };
            case "right":
                return { x: -40, y: 0 };
            default:
                return { x: 0, y: 40 };
        }
    };

    // Animation variants based on mode
    const getVariants = (): Variants => {
        const offset = getOffset();

        switch (mode) {
            case "fade":
                return {
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            duration,
                            delay,
                            ease: EASING.outExpo,
                        },
                    },
                };
            case "slide":
                return {
                    hidden: {
                        opacity: 0,
                        x: offset.x,
                        y: offset.y,
                    },
                    visible: {
                        opacity: 1,
                        x: 0,
                        y: 0,
                        transition: {
                            duration,
                            delay,
                            ease: EASING.outExpo,
                        },
                    },
                };
            case "scale":
                return {
                    hidden: {
                        opacity: 0,
                        scale: 0.9,
                    },
                    visible: {
                        opacity: 1,
                        scale: 1,
                        transition: {
                            duration,
                            delay,
                            ease: EASING.outExpo,
                        },
                    },
                };
            case "stagger":
                return {
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.08,
                            delayChildren: delay,
                        },
                    },
                };
            default:
                return {
                    hidden: { opacity: 0 },
                    visible: { opacity: 1 },
                };
        }
    };

    const animateState = shouldShow ? "visible" : "hidden";
    
    return (
        <motion.div
            ref={containerRef}
            className={className}
            initial="hidden"
            animate={animateState}
            variants={(reducedMotion || simplifiedMotion) ? undefined : getVariants()}
            style={(reducedMotion || simplifiedMotion) ? { opacity: 1, transform: 'none' } : undefined}
        >
            {children}
        </motion.div>
    );
}

// Stagger item for use inside Reveal with mode="stagger"
interface StaggerItemProps {
    children: ReactNode;
    className?: string;
}

export function StaggerItem({ children, className = "" }: StaggerItemProps) {
    const reducedMotion = useReducedMotion();
    const simplifiedMotion = useSimplifiedMotion();

    // HYDRATION FIX: Always render motion.div for consistent SSR/CSR output
    return (
        <motion.div
            className={className}
            variants={(reducedMotion || simplifiedMotion) ? undefined : {
                hidden: { opacity: 0, y: 20 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: DURATION.normal,
                        ease: EASING.outExpo,
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
}
