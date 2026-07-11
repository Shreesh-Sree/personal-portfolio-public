"use client";

import { useEffect, useState, ReactNode } from "react";
import { safeRequestIdleCallback } from "@/lib/scheduler";

export function Deferred({ children }: { children: ReactNode }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Wait for browser idle or 3s timeout
        safeRequestIdleCallback(() => {
            setMounted(true);
        }, { timeout: 3000 });
    }, []);

    if (!mounted) return null;

    return <>{children}</>;
}
