"use client";

import dynamic from "next/dynamic";
import { useState, useEffect, startTransition } from "react";
import { ThemeTransitionOverlay } from "@/components/ui/ThemeTransitionOverlay";

// Lazy load heavy Three.js component with SSR disabled
const GradientOrb = dynamic(
    () => import("@/components/canvas/GradientOrb"),
    { ssr: false, loading: () => null }
);

// Lazy load cursor (not needed for initial render)
// Lazy load cursor (not needed for initial render)
const CustomCursor = dynamic(
    () => import("@/components/motion/Cursor"),
    { ssr: false, loading: () => null }
);

// Lazy load Analytics
const FirebaseAnalytics = dynamic(
    () => import("@/components/analytics/FirebaseAnalytics"),
    { ssr: false, loading: () => null }
);

import { safeRequestIdleCallback, safeCancelIdleCallback } from "@/lib/scheduler";

/**
 * ClientProviders - Isolated client component for heavy features
 * - Defer loading until after first paint
 * - All heavy components load on ALL devices (no mobile detection)
 */
export function ClientProviders() {
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        // Defer heavy components until after first paint
        const timer = safeRequestIdleCallback(() => {
            startTransition(() => {
                setIsReady(true);
            });
        }, { timeout: 1000 });

        return () => safeCancelIdleCallback(timer);
    }, []);

    if (!isReady) return null;

    return (
        <>
            <ThemeTransitionOverlay />
            <CustomCursor />
            <GradientOrb />
            <FirebaseAnalytics />
        </>
    );
}
