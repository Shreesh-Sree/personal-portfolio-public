"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import lozad from "lozad";

interface LazyLoaderProps {
    children: ReactNode;
    placeholder?: ReactNode;
    className?: string;
    threshold?: number;
}

/**
 * LazyLoader
 * 
 * Uses Lozad.js (IntersectionObserver) to defer rendering of children
 * until the element enters the viewport.
 * 
 * Useful for breaking up large bundles by wrapping dynamic imports
 * or heavy components.
 */
export default function LazyLoader({
    children,
    placeholder,
    className = "",
    threshold = 0.1
}: LazyLoaderProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const observerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!observerRef.current) return;

        // Create lozad observer
        const observer = lozad(observerRef.current, {
            rootMargin: "200px 0px", // Preload slightly before view
            threshold: threshold,
            load: () => {
                setIsLoaded(true);
            }
        });

        observer.observe();

        return () => {
            // Lozad doesn't have a clean unstick easily exposed, 
            // but in React we just let the component unmount.
            // If we wanted to be strict we could disconnect the internal IO.
        };
    }, [threshold]);

    return (
        <div ref={observerRef} className={`lazy-loader ${className}`} data-loaded={isLoaded}>
            {isLoaded ? children : (placeholder || <div className="w-full h-32 animate-pulse bg-ash/5 rounded-lg" />)}
        </div>
    );
}
