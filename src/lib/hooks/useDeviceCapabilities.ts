"use client";

import { useState, useEffect, useMemo } from "react";

export interface DeviceCapabilities {
    // Screen
    isMobile: boolean;           // < 768px
    isTablet: boolean;           // 768-1023px
    isDesktop: boolean;          // >= 1024px

    // Input
    hasTouch: boolean;           // Touch capable
    hasCoarsePointer: boolean;   // Finger/stylus (not mouse)

    // Performance
    isLowEnd: boolean;           // Low CPU/memory device
    prefersReducedMotion: boolean;

    // Network
    isSlowConnection: boolean;   // 2G/3G or save-data
}

const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

export function useDeviceCapabilities(): DeviceCapabilities {
    const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
        isMobile: true,  // Default to mobile for safety (Mobile First / Progressive Enhancement)
        isTablet: false,
        isDesktop: false,
        hasTouch: false,
        hasCoarsePointer: false,
        isLowEnd: false, // Assume capable until proven otherwise? No, assume simple.
        prefersReducedMotion: false,
        isSlowConnection: false,
    });

    useEffect(() => {
        const detectCapabilities = (): DeviceCapabilities => {
            const width = window.innerWidth;

            // Screen size detection
            const isMobile = width < MOBILE_BREAKPOINT;
            const isTablet = width >= MOBILE_BREAKPOINT && width < TABLET_BREAKPOINT;
            const isDesktop = width >= TABLET_BREAKPOINT;

            // Input detection
            const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

            // Performance detection
            const cpuCores = navigator.hardwareConcurrency || 4;
            // @ts-expect-error - deviceMemory is not in all browsers
            const memory = navigator.deviceMemory || 4;
            const isLowEnd = cpuCores <= 4 || memory <= 4;

            // Reduced motion preference
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            // Network detection
            // @ts-expect-error - connection is not in all browsers
            const connection = navigator.connection;
            const isSlowConnection = connection ? (
                connection.saveData ||
                connection.effectiveType === '2g' ||
                connection.effectiveType === 'slow-2g' ||
                connection.effectiveType === '3g'
            ) : false;

            return {
                isMobile,
                isTablet,
                isDesktop,
                hasTouch,
                hasCoarsePointer,
                isLowEnd,
                prefersReducedMotion,
                isSlowConnection,
            };
        };

        // Initial detection
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCapabilities(detectCapabilities());

        // Throttled resize handler for mobile performance
        let resizeTimeoutId: ReturnType<typeof setTimeout> | null = null;
        const throttledResize = () => {
            if (resizeTimeoutId) return;
            resizeTimeoutId = setTimeout(() => {
                setCapabilities(detectCapabilities());
                resizeTimeoutId = null;
            }, 100);
        };

        // Listen for reduced motion changes
        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handleMotionChange = () => {
            setCapabilities(prev => ({
                ...prev,
                prefersReducedMotion: motionQuery.matches,
            }));
        };

        window.addEventListener('resize', throttledResize, { passive: true });
        motionQuery.addEventListener('change', handleMotionChange);

        return () => {
            if (resizeTimeoutId) clearTimeout(resizeTimeoutId);
            window.removeEventListener('resize', throttledResize);
            motionQuery.removeEventListener('change', handleMotionChange);
        };
    }, []);

    return capabilities;
}

// Helper hook: Should we use premium features?
export function usePremiumFeatures(): boolean {
    const { isDesktop, isLowEnd, prefersReducedMotion, isSlowConnection } = useDeviceCapabilities();

    return useMemo(() => {
        // Premium features only on desktop, non-low-end devices, with good connection
        return isDesktop && !isLowEnd && !prefersReducedMotion && !isSlowConnection;
    }, [isDesktop, isLowEnd, prefersReducedMotion, isSlowConnection]);
}

// Helper hook: Should we skip heavy animations?
export function useSimplifiedMotion(): boolean {
    const { isMobile, isTablet, hasTouch, isLowEnd, prefersReducedMotion, isSlowConnection } = useDeviceCapabilities();

    return useMemo(() => {
        return isMobile || isTablet || hasTouch || isLowEnd || prefersReducedMotion || isSlowConnection;
    }, [isMobile, isTablet, hasTouch, isLowEnd, prefersReducedMotion, isSlowConnection]);
}
