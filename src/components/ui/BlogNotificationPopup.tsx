"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import Link from "next/link";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { Post } from "@/lib/supabase/types";
import { X, ArrowRight, Cpu, Activity } from "lucide-react";

interface BlogNotificationPopupProps {
    latestPost: Post | null;
}

const POPUP_STORAGE_PREFIX = "blog-popup-dismissed-";

/**
 * Render a dismissible notification popup suggesting the latest blog post.
 *
 * The popup appears 2 seconds after the component mounts (unless previously dismissed for the same post),
 * auto-dismisses after 30 seconds, and can be dismissed by clicking the close button, clicking the link,
 * swiping the popup to the right, or programmatic dismissal. Dismissal is persisted per post in sessionStorage
 * so the same post's popup will remain hidden for the session after dismissal.
 *
 * @param latestPost - The latest post to promote; if `null` the component renders nothing.
 * @returns The popup element when a post is available and the component has mounted, otherwise `null`.
 */
export function BlogNotificationPopup({ latestPost }: BlogNotificationPopupProps) {
    const [mounted, setMounted] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const reducedMotion = useReducedMotion();
    // Use a stable random value based on post slug or title length to avoid hydration mismatch
    const randomId = latestPost ? (latestPost.slug.length * 17) % 1000 : 0;

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    const handleDismiss = useCallback(() => {
        if (latestPost) {
            const dismissedKey = `${POPUP_STORAGE_PREFIX}${latestPost.slug}`;
            sessionStorage.setItem(dismissedKey, "true");
        }
        setShowPopup(false);
    }, [latestPost]);

    useEffect(() => {
        if (!mounted || !latestPost) return;

        const dismissedKey = `${POPUP_STORAGE_PREFIX}${latestPost.slug}`;
        const isDismissed = sessionStorage.getItem(dismissedKey);

        if (!isDismissed) {
            const timer = setTimeout(() => {
                setShowPopup(true);
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [mounted, latestPost]);

    // Auto-dismiss after 30 seconds
    useEffect(() => {
        if (!showPopup) return;

        const timer = setTimeout(() => {
            handleDismiss();
        }, 30000);

        return () => clearTimeout(timer);
    }, [showPopup, handleDismiss]);

    const handleDragEnd = (_: unknown, info: PanInfo) => {
        if (info.offset.x > 100) {
            handleDismiss();
        }
    };

    if (!mounted || !latestPost) return null;

    return (
        <AnimatePresence>
            {showPopup && (
                <motion.div
                    initial={reducedMotion ? { opacity: 0 } : { x: 400, opacity: 0, scale: 0.9 }}
                    animate={reducedMotion ? { opacity: 1 } : { x: 0, opacity: 1, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { x: 100, opacity: 0, scale: 0.95 }}
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 25,
                        mass: 0.8
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 400 }}
                    dragElastic={0.2}
                    onDragEnd={handleDragEnd}
                    className="fixed bottom-24 left-4 right-4 lg:bottom-8 lg:right-8 lg:left-auto z-[60] w-auto lg:w-[340px] perspective-1000"
                    style={{ touchAction: "pan-x" }}
                >
                    {/* Main Holographic Container */}
                    <div 
                        className="relative group backdrop-blur-xl border border-black/10 dark:border-white/10 overflow-hidden !bg-white dark:!bg-black/90"
                        style={{
                            clipPath: "polygon(0 0, 100% 0, 100% 85%, 92% 100%, 0 100%)",
                            boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)"
                        }}
                    >
                        {/* 1. Animated Scanline Overlay - Dark Mode Only */}
                        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30 hidden dark:block">
                            <div 
                                className="absolute inset-0 opacity-20" 
                                style={{
                                    backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)",
                                    backgroundSize: "4px 4px"
                                }}
                            />
                            <div className="absolute w-full h-[200%] bg-gradient-to-b from-transparent via-accent/5 to-transparent animate-scanline" />
                        </div>

                        {/* 2. Dynamic Border Glow */}
                        <div className="absolute inset-0 z-0 pointer-events-none opacity-50 dark:opacity-100">
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-80" />
                            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-50" />
                            <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-accent/50 to-transparent opacity-50" />
                        </div>

                        {/* Content Wrapper */}
                        <div className="relative z-10 p-5">
                            
                            {/* Header: Tech Data Row */}
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <div className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                                    </div>
                                    <span className="text-[9px] font-mono tracking-[0.2em] text-accent font-bold uppercase animate-pulse">
                                        Incoming_Signal
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-[9px] font-mono text-black/70 dark:text-white/70">
                                    <Activity className="w-3 h-3 text-accent/50" />
                                    <span>NET.0{randomId}</span>
                                    <Cpu className="w-3 h-3" />
                                </div>
                            </div>

                            {/* Title Section */}
                            <div className="relative mb-4 group-hover:translate-x-1 transition-transform duration-300">
                                <h4 className="text-black dark:text-white font-doto font-bold text-lg leading-tight mb-1 line-clamp-2 dark:text-shadow-glow">
                                    {latestPost.title}
                                </h4>
                                <div className="h-0.5 w-12 bg-accent/60 mt-2 shadow-[0_0_8px_rgba(193,95,60,0.6)]" />
                            </div>

                            {/* Action Row */}
                            <div className="flex items-center justify-between mt-4">
                                <Link
                                    href={`/thoughts/${latestPost.slug}`}
                                    onClick={handleDismiss}
                                    className="group/btn relative overflow-hidden inline-flex items-center gap-2 px-5 py-2 bg-accent/10 border border-accent/20 hover:border-accent/60 hover:bg-accent/20 transition-all duration-300"
                                >
                                    <span className="relative z-10 text-[10px] font-mono font-bold tracking-widest text-accent uppercase group-hover/btn:text-white transition-colors">
                                        Decrypt_Data
                                    </span>
                                    <ArrowRight className="relative z-10 w-3 h-3 text-accent group-hover/btn:text-white group-hover/btn:translate-x-1 transition-all" />
                                    
                                    {/* Button Fill Effect */}
                                    <div className="absolute inset-0 bg-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
                                </Link>

                                <div className="flex items-center gap-3">
                                    <span className="text-[8px] font-mono text-black/60 dark:text-white/50 tracking-widest hidden sm:block">
                                        {/* AUTO_DISMISS */}
                                    </span>
                                    <button
                                        onClick={handleDismiss}
                                        className="text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-sm"
                                        aria-label="Dismiss"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Holo Gradient Overlay - Dark Mode Only */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 via-transparent to-blue-500/5 pointer-events-none mix-blend-screen hidden dark:block" />
                        
                        {/* Corner Accents */}
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent/40 rounded-br-sm" />
                        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-black/20 dark:border-white/20" />
                    </div>

                    {/* Ambient Glow Behind */}
                    <div className="absolute inset-0 -z-10 bg-accent/20 blur-[50px] opacity-0 group-hover:opacity-40 transition-opacity duration-700" />
                </motion.div>
            )}
        </AnimatePresence>
    );
}