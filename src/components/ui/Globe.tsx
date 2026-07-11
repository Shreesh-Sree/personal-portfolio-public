"use client";

import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";
import { useDeviceCapabilities } from "@/lib/hooks/useDeviceCapabilities";

interface GlobeProps {
    className?: string;
    scale?: number;
    baseColor?: [number, number, number];
    markerColor?: [number, number, number];
    glowColor?: [number, number, number];
}

export default function Globe({
    className,
    scale = 1,
    baseColor = [0.75, 0.37, 0.23], // Default orange
    markerColor = [1, 1, 1], // Default white
    glowColor = [0.75, 0.37, 0.23], // Default orange
}: GlobeProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const divRef = useRef<HTMLDivElement>(null);
    const phiRef = useRef(0);
    const [isVisible, setIsVisible] = useState(false);
    const { isMobile, isTablet, isLowEnd, isSlowConnection } = useDeviceCapabilities();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        if (divRef.current) {
            observer.observe(divRef.current);
        }

        return () => {
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!isVisible || !canvasRef.current) return;

        const onResize = () => canvasRef.current && canvasRef.current.offsetWidth;
        window.addEventListener('resize', onResize);
        onResize();

        const isConstrainedDevice = isMobile || isTablet || isLowEnd || isSlowConnection;
        const dpr = isConstrainedDevice ? 1 : 2;
        const samples = isConstrainedDevice ? 4000 : 16000;
        const globeSize = Math.round((isConstrainedDevice ? 300 : 550) * scale);
        const rotationSpeed = isConstrainedDevice ? 0.002 : 0.003;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let globe: any;
        try {
            globe = createGlobe(canvasRef.current, {
                devicePixelRatio: dpr,
                width: globeSize * 2,
                height: globeSize * 2,
                phi: 0,
                theta: 0,
                dark: 1,
                diffuse: 1.2,
                mapSamples: samples,
                mapBrightness: 6,
                baseColor: baseColor,
                markerColor: markerColor,
                glowColor: glowColor,
                markers: [
                    { location: [13.0827, 80.2707], size: 0.1 }, // Chennai
                ],
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onRender: (state: Record<string, any>) => {
                    state.phi = phiRef.current;
                    phiRef.current += rotationSpeed;
                },
            });
        } catch (e) {
            console.error("Failed to initialize Globe:", e);
        }

        return () => {
            if (globe) globe.destroy();
            window.removeEventListener('resize', onResize);
        };
    }, [isVisible, isMobile, isTablet, isLowEnd, isSlowConnection, scale, baseColor, markerColor, glowColor]);

    return (
        <div ref={divRef} className={`relative flex items-center justify-center w-full max-w-[600px] aspect-square ${className}`}>
            <canvas
                ref={canvasRef}
                style={{ width: 600, height: 600, maxWidth: "100%", aspectRatio: 1, opacity: isVisible ? 1 : 0, transition: 'opacity 1s ease' }}
            />
        </div>
    );
}
