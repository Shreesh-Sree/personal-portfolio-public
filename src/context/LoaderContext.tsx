"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { useDeviceCapabilities } from "@/lib/hooks/useDeviceCapabilities";
import { usePathname } from "next/navigation";

interface LoaderContextType {
    isLoading: boolean;
    triggerLoading: (minDuration?: number) => Promise<void>;
    setIsLoading: (loading: boolean) => void;
}

const LoaderContext = createContext<LoaderContextType | undefined>(undefined);

export function LoaderProvider({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(false); // Disable initial blocker for LCP
    const { isMobile, isTablet } = useDeviceCapabilities();
    const hasTriggeredInitialLoad = useRef(false);
    const pathname = usePathname();

    const triggerLoading = useCallback(async (minDuration = 500) => {
        setIsLoading(true);
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                setIsLoading(false);
                resolve();
            }, minDuration);
        });
    }, []);

    // Initial load for mobile/tablet to show message (ONLY on Home Page)
    useEffect(() => {
        if ((isMobile || isTablet) && !hasTriggeredInitialLoad.current && pathname === "/") {
            hasTriggeredInitialLoad.current = true;
            // eslint-disable-next-line react-hooks/set-state-in-effect
            triggerLoading(4000);
        }
    }, [isMobile, isTablet, triggerLoading, pathname]);

    return (
        <LoaderContext.Provider value={{ isLoading, triggerLoading, setIsLoading }}>
            {children}
        </LoaderContext.Provider>
    );
}

export function useLoader() {
    const context = useContext(LoaderContext);
    if (context === undefined) {
        throw new Error("useLoader must be used within a LoaderProvider");
    }
    return context;
}
