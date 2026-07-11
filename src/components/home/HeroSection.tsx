"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { useSimplifiedMotion } from "@/lib/hooks/useDeviceCapabilities";
import { ArrowUpRight } from "lucide-react";
import { StaticProfileCard } from "@/components/ui/ProfileCard";

const ProfileCard = dynamic(() => import("@/components/ui/ProfileCard"), {
    ssr: true,
    loading: () => <StaticProfileCard />, // Use static card as loading state too!
});

// Breach line component
const BreachLine = ({ onProgress }: { onProgress: (p: number) => void }) => {
    const [mounted, setMounted] = useState(false);
    const reducedMotion = useReducedMotion();
    const simplifiedMotion = useSimplifiedMotion();
    
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
        if (reducedMotion || simplifiedMotion) {
            onProgress(100);
            return;
        }
        
        const duration = 2500;
        const startTime = performance.now();
        let frame: number;
        
        const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min((elapsed / duration) * 100, 100);
            onProgress(progress);
            
            if (progress < 100) {
                frame = requestAnimationFrame(animate);
            }
        };
        
        const timer = setTimeout(() => {
            frame = requestAnimationFrame(animate);
        }, 300);
        
        return () => {
            clearTimeout(timer);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [onProgress, reducedMotion, simplifiedMotion]);
    
    if (!mounted || reducedMotion || simplifiedMotion) return null;
    
    return (
        <motion.div
            className="fixed inset-0 pointer-events-none z-50"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 2.8, duration: 0.5 }}
        >
            <motion.div
                className="absolute top-0 bottom-0 w-[2px] bg-accent"
                initial={{ left: "0%" }}
                animate={{ left: "100%" }}
                transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                style={{
                    boxShadow: `
                        0 0 30px var(--accent-primary),
                        0 0 60px var(--accent-primary),
                        0 0 90px rgba(193, 95, 60, 0.4)
                    `
                }}
            />
        </motion.div>
    );
};

// Minimal coordinate display
const Coordinate = ({ label, value, className = "" }: { label: string; value: string; className?: string }) => (
    <span className={`text-[10px] lg:text-xs font-mono tracking-widest text-black/90 dark:text-white/90 ${className}`}>
        <span className="text-accent/70 mr-2">[{label}]</span>
        {value}
    </span>
);

export default function HeroSection() {
    const reducedMotion = useReducedMotion();
    const simplifiedMotion = useSimplifiedMotion();
    // Removed hydration blocking for LCP - text must be visible immediately

    const containerRef = useRef<HTMLDivElement>(null);

    // Only animate complex stuff if not reduced motion AND not simplified (mobile)
    const animate = !reducedMotion && !simplifiedMotion; 
    // For LCP, we treat 'isRevealed' as always true for the layout/visibility, 
    // or we just remove the dependency for the text. 
    // Let's keep the breach line animation but NOT hide the text initially.
    // The text will be visible, and the breach line will just pass over it.
    
    return (
        <section 
            ref={containerRef}
            suppressHydrationWarning
            className="relative min-h-[100svh] bg-white dark:bg-[#050505] text-black dark:text-white overflow-hidden selection:bg-accent selection:text-white dark:selection:text-black pb-80 lg:pb-0"
        >
            {/* Technical Grid Background */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
             <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_40%,rgba(0,0,0,0),rgba(255,255,255,1))] dark:bg-[radial-gradient(circle_800px_at_50%_40%,rgba(0,0,0,0),#050505)] pointer-events-none" />

            {/* Breach Line Animation - purely decorative now, doesn't gate content */}
            {animate && <BreachLine onProgress={() => {}} />}
            
            {/* Corner Coordinates - Enhanced HUD */}
            <div className="absolute inset-0 p-6 lg:p-12 pointer-events-none z-20 flex flex-col justify-between">
                {/* Top Row */}
                <div className="flex justify-between items-start">
                    <motion.div
                        initial={animate ? { opacity: 0 } : { opacity: 1 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col gap-1"
                    >
                        <Coordinate label="COORDS" value="13.08°N, 80.27°E" />
                        <Coordinate label="GEO" value="Chennai, IND" />
                    </motion.div>

                    <motion.div
                        initial={animate ? { opacity: 0 } : { opacity: 1 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col items-end gap-1"
                    >
                         <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
                            <span className="text-[10px] lg:text-xs font-mono tracking-widest text-black dark:text-white uppercase font-bold">
                                SYSTEM_ONLINE
                            </span>
                        </div>
                        <Coordinate label="LATENCY" value="24ms" />
                    </motion.div>
                </div>

                {/* Bottom Row */}
                <div className="flex justify-between items-end">
                    <motion.div
                        initial={animate ? { opacity: 0 } : { opacity: 1 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col gap-1"
                    >
                        <Coordinate label="VERSION" value="2.5.0-RC" />
                        <span className="text-[10px] text-accent/50 font-mono tracking-widest mt-1">
                            {"// INITIALIZING UI..."}
                        </span>
                    </motion.div>

                     <motion.div
                        initial={animate ? { opacity: 0 } : { opacity: 1 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="text-right"
                    >
                        <Coordinate label="DATE" value={new Date().toLocaleDateString('en-GB').replace(/\//g, '.')} />
                    </motion.div>
                </div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 min-h-[100svh] flex flex-col justify-center px-5 sm:px-8 lg:px-16 py-20 lg:py-0">
                <div className="w-full max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-center">
                    
                    {/* LEFT: Typography Layer */}
                    <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-center items-center lg:items-center text-center">
                        
                        {/* Name - LCP Element - ALWAYS VISIBLE */}
                        <div className="relative">
                            <h1 className="text-[18vw] sm:text-[12vw] lg:text-[7rem] font-black font-doto text-black dark:text-white leading-none">
                                SHREESH
                            </h1>
                        </div>

                        {/* Role - ALWAYS VISIBLE */}
                        <div className="mt-2">
                            <h2 className="text-lg sm:text-[2vw] lg:text-[1.5rem] font-mono font-bold text-accent tracking-[0.3em] sm:tracking-[0.5em]">
                                Developer
                            </h2>
                        </div>
                        
                         {/* Divider Line */}
                         <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                            className="h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent my-4 lg:my-8 origin-center w-full max-w-[300px] lg:max-w-[400px]"
                        />

                        {/* Tagline - Minimal */}
                         <motion.div
                             initial={animate ? { opacity: 0 } : { opacity: 0.6 }}
                             animate={{ opacity: 0.6 }}
                             transition={{ duration: 0.8, delay: 0.6 }}
                             className="flex flex-col items-center gap-2"
                         >
                            <p className="text-black dark:text-white text-sm sm:text-base font-mono tracking-wider max-w-md text-center">
                                BUILDING SYSTEMS THAT DEFY GRAVITY.
                            </p>
                            <div className="flex gap-2 mt-2">
                                <span className="w-1 h-1 bg-accent rounded-full" />
                                <span className="w-1 h-1 bg-accent rounded-full opacity-50" />
                                <span className="w-1 h-1 bg-accent rounded-full opacity-25" />
                            </div>
                        </motion.div>

                        {/* Single CTA - Enter */}
                        <motion.div
                            initial={animate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="mt-8 lg:mt-16 mb-12 lg:mb-0"
                        >
                            <button
                                onClick={() => {
                                    const aboutSection = document.getElementById('about');
                                    if (aboutSection) {
                                        aboutSection.scrollIntoView({ behavior: 'smooth' });
                                    }
                                }}
                                className="group relative px-10 py-5 bg-black dark:bg-white text-white dark:text-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-accent hover:text-white dark:hover:bg-accent dark:hover:text-white transition-all overflow-hidden flex items-center gap-2"
                            >
                                <span className="relative z-10">ENTER_SYSTEM</span>
                                <ArrowUpRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </motion.div>
                    </div>

                    {/* RIGHT: Profile Card */}
                    <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col justify-center items-center lg:justify-center relative w-full">
                        <motion.div
                            initial={animate ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full max-w-[85vw] sm:max-w-sm lg:max-w-none mx-auto"
                        >
                             {/* Technical Decoration around card */}
                            <div className="absolute -inset-4 border border-black/5 dark:border-white/5 rounded-[40px] pointer-events-none" />
                            <div className="absolute -inset-4 border border-dashed border-black/10 dark:border-white/10 rounded-[40px] pointer-events-none animate-spin-slow" style={{ animationDuration: '60s' }} />

                            {/* Nuclear Option: Render Static Card for Mobile/Reduced Motion */}
                            {(reducedMotion || simplifiedMotion) ? (
                                <StaticProfileCard />
                            ) : (
                                <ProfileCard />
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>

             {/* Bottom Gradient Fade */}
             <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10 bg-gradient-to-t from-white dark:from-[#050505] to-transparent" />
        </section>
    );
}
