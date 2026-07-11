"use client";

import { useEffect, useRef, ReactNode, startTransition } from "react";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { useSimplifiedMotion } from "@/lib/hooks/useDeviceCapabilities";

import { safeRequestIdleCallback, safeCancelIdleCallback } from "@/lib/scheduler";

interface SmoothScrollProps {
    children: ReactNode;
}

/**
 * SmoothScroll - Lenis smooth scrolling
 * Disabled for reduced motion AND mobile/low-end devices (native scroll is better there)
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lenisRef = useRef<any>(null);
    const rafRef = useRef<number | null>(null);
    const reducedMotion = useReducedMotion();
    const simplifiedMotion = useSimplifiedMotion();


    // Skip for reduced motion preference OR simplified motion (mobile/low-end)
    // Native scrolling is more performant on mobile than JS-driven scrolling
    const shouldDisable = reducedMotion || simplifiedMotion;

    useEffect(() => {
        // Don't enable smooth scroll if disabled
        if (shouldDisable) {
            return;
        }

        // Defer Lenis initialization to after first paint for faster initial render
        const timer = safeRequestIdleCallback(async () => {
            const Lenis = (await import("lenis")).default;

            startTransition(() => {
                const lenis = new Lenis({
                    duration: 1.6, // Longer duration = smoother feel
                    easing: (t: number) => 1 - Math.pow(1 - t, 4), // Quartic ease-out for buttery smoothness
                    orientation: "vertical",
                    gestureOrientation: "vertical",
                    smoothWheel: true,
                    wheelMultiplier: 0.8, // Slower = smoother feel
                    touchMultiplier: 1.5,
                    lerp: 0.08, // Lower lerp = smoother interpolation
                    infinite: false,
                });

                lenisRef.current = lenis;

                // Animation frame loop
                function raf(time: number) {
                    lenis.raf(time);
                    rafRef.current = requestAnimationFrame(raf);
                }

                rafRef.current = requestAnimationFrame(raf);
                // setInitialized(true); // removed unused state
            });
        }, { timeout: 500 });

        // Cleanup
        return () => {
            safeCancelIdleCallback(timer);
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }
            if (lenisRef.current) {
                lenisRef.current.destroy();
                lenisRef.current = null;
            }
        };
    }, [shouldDisable]);

    return <>{children}</>;
}

// Hook to access Lenis instance
export function useLenis() {
    // Placeholder for future use
    return null; 
}
