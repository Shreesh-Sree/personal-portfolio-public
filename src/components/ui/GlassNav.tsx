"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

interface GlassNavProps {
    backHref?: string;
    backLabel?: string;
    pageTitle: string;
}

export default function GlassNav({
    backHref = "/",
    backLabel = "← back",
    pageTitle,
    className = "",
}: GlassNavProps & { className?: string }) {
    return (
        <header className={`fixed top-0 left-0 right-0 z-50 pointer-events-none ${className}`} suppressHydrationWarning>
            <nav className="w-full px-4 md:px-8 pt-4 md:pt-12 pb-3 flex justify-between items-center gap-3 md:gap-6 bg-transparent" suppressHydrationWarning>
                
                {/* Back button wrapper - clickable */}
                <div className="pointer-events-auto">
                    <Link href={backHref} aria-label={backLabel} className="group relative">
                        <motion.div
                            className="relative h-[40px] md:h-[44px] px-4 md:px-6 flex items-center justify-center gap-2 md:gap-3 !bg-white dark:!bg-zinc-900/90 backdrop-blur-md border border-black/10 dark:border-white/10 shadow-sm transition-all duration-300 hover:border-accent/40 rounded-sm"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {/* Corner Accents */}
                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-black/20 dark:border-white/20 group-hover:border-accent transition-colors" />
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-black/20 dark:border-white/20 group-hover:border-accent transition-colors" />
                            
                            {/* Scanline subtle */}
                            {/* Grid overlay removed */}

                            <ArrowLeft className="w-3 md:w-3.5 h-3 md:h-3.5 text-accent" />
                            <span className="text-[10px] md:text-xs font-mono font-bold uppercase tracking-[0.15em] text-black/80 dark:text-white/80 group-hover:text-black dark:group-hover:text-white transition-colors">
                                {backLabel.replace("← ", "").replace("SYSTEM_ROOT", "ROOT")}
                            </span>
                        </motion.div>
                    </Link>
                </div>

                {/* Page Title wrapper - clickable (if needed) or just visible */}
                <div className="pointer-events-auto">
                    <motion.div
                        className="relative h-[40px] md:h-[44px] px-4 md:px-8 flex items-center justify-center gap-2 md:gap-3 !bg-white dark:!bg-zinc-900/90 backdrop-blur-md border border-black/10 dark:border-white/10 shadow-sm cursor-default rounded-sm"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {/* Corner Accents */}
                        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-black/20 dark:border-white/20" />
                        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-black/20 dark:border-white/20" />

                        {/* Indicator Dot */}
                        <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />

                        <span className="text-[10px] md:text-xs font-mono font-bold uppercase tracking-[0.15em] text-black/80 dark:text-white/80">
                            {pageTitle}
                        </span>
                    </motion.div>
                </div>

            </nav>
        </header>
    );
}
