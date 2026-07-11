"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Activity, Clock } from "lucide-react";

export function SystemStats() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });
    
    const [progress, setProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState("");

    // Update progress text
    useEffect(() => {
        return scrollYProgress.on("change", (latest) => {
            setProgress(Math.round(latest * 100));
        });
    }, [scrollYProgress]);

    // Clock
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setCurrentTime(now.toLocaleTimeString("en-US", { 
                hour12: false, 
                hour: "2-digit", 
                minute: "2-digit",
                second: "2-digit"
            }));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="p-5 border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 backdrop-blur-sm rounded-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3 font-mono text-sm text-accent uppercase tracking-[0.2em]">
                    <Activity className="w-4 h-4" />
                    <span>Sys_Status</span>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shadow-[0_0_12px_var(--accent-primary)]" />
            </div>

            {/* Reading Progress */}
            <div className="mb-5 space-y-2">
                <div className="flex justify-between font-mono text-xs text-black/60 dark:text-white/60 uppercase font-medium">
                    <span>Read_Progress</span>
                    <span className="text-accent">{progress}%</span>
                </div>
                {/* Progress Bar Container */}
                <div className="w-full h-1 bg-black/10 dark:bg-white/10 overflow-hidden">
                    <motion.div 
                        className="h-full bg-accent"
                        style={{ scaleX, transformOrigin: "0%" }}
                    />
                </div>
                {/* Decorative ticks */}
                <div className="flex justify-between">
                     {[...Array(10)].map((_, i) => (
                         <div key={i} className="w-[1px] h-1 bg-black/10 dark:bg-white/10" />
                     ))}
                </div>
            </div>

            {/* Time / Uptime */}
            <div className="flex items-center gap-3 pt-4 border-t border-black/10 dark:border-white/10">
                <Clock className="w-3.5 h-3.5 text-black/50 dark:text-white/50" />
                <div className="flex flex-col">
                    <span className="font-mono text-[10px] text-black/50 dark:text-white/50 uppercase tracking-widest font-medium">
                        Local_Time
                    </span>
                    <span className="font-mono text-sm font-semibold text-black/80 dark:text-white/80">
                        {currentTime || "00:00:00"}
                    </span>
                </div>
            </div>
            
            {/* Removed Animated Noise / Visualizer for cleaner look */}
        </div>
    );
}
