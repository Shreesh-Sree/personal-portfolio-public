"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useLoader } from "@/context/LoaderContext";
import { useTheme } from "@/lib/ThemeContext";
import { useDeviceCapabilities } from "@/lib/hooks/useDeviceCapabilities";
import { usePathname } from "next/navigation";

export function CinematicLoader() {
    const { isLoading } = useLoader();
    const { theme } = useTheme();
    const { isMobile, isTablet } = useDeviceCapabilities();
    const pathname = usePathname();

    const isRootMobile = (isMobile || isTablet) && pathname === "/";

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <motion.div
                    className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-colors duration-500
                        ${theme === "dark" ? "bg-ink/95" : "bg-paper/95"} backdrop-blur-md`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }}
                    style={{ pointerEvents: "all" }}
                >
                    <div className="relative flex flex-col items-center justify-center heartbeat-loader">
                        {/* Show SVG if NOT on mobile+root (i.e. Desktop OR other pages) */}
                        {!isRootMobile && (
                            <svg width="64px" height="48px" viewBox="0 0 64 48">
                                <polyline points="0.157 23.954, 14 23.954, 21.843 48, 43 0, 50 24, 64 24" id="back" />
                                <polyline points="0.157 23.954, 14 23.954, 21.843 48, 43 0, 50 24, 64 24" id="front" />
                            </svg>
                        )}

                        {/* Show Text only on mobile+root */}
                        {isRootMobile && (
                            <motion.p
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2, duration: 0.8 }}
                                className="max-w-[80vw] text-center text-xs sm:text-sm font-mono tracking-[0.2em] uppercase font-bold text-accent leading-relaxed"
                            >
                                Switch to Desktop
                                <br />
                                for Full Immersion !
                            </motion.p>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
