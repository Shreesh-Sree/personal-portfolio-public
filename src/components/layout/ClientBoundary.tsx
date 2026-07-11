"use client";

import dynamic from "next/dynamic";
import { useState, useEffect, startTransition } from "react";

// Lazy load heavy components with SSR disabled
const GradientOrb = dynamic(
  () => import("@/components/canvas/GradientOrb"),
  { ssr: false, loading: () => null }
);

const CustomCursor = dynamic(
  () => import("@/components/motion/Cursor"),
  { ssr: false, loading: () => null }
);

const FirebaseAnalytics = dynamic(
  () => import("@/components/analytics/FirebaseAnalytics"),
  { ssr: false, loading: () => null }
);

import { safeRequestIdleCallback, safeCancelIdleCallback } from "@/lib/scheduler";

/**
 * ClientBoundary - Isolated client component for heavy features
 * - Defer loading until after first paint
 * - All heavy components isolated to prevent blocking hydration
 */
export default function ClientBoundary() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Defer heavy components until after first paint
    const timer = safeRequestIdleCallback(
      () => {
        startTransition(() => {
          setIsReady(true);
        });
      },
      { timeout: 1000 }
    );

    return () => safeCancelIdleCallback(timer);
  }, []);

  if (!isReady) return null;

  return (
    <>
      <CustomCursor />
      <GradientOrb />
      <FirebaseAnalytics />
    </>
  );
}
