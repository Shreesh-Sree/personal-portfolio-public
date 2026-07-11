"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Terminal, Cpu } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

export function PageLoader() {
  const [isPresent, setIsPresent] = useState(true);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    // Force a minimum display time for the loader to ensure the effect is felt
    const timer = setTimeout(() => {
      setIsPresent(false);
    }, 800); // 800ms "boot" time

    return () => clearTimeout(timer);
  }, []);

  // Allow disabling loader for testing (e.g. Cypress)
  if (typeof window !== 'undefined' && window.sessionStorage.getItem('DisableLoader')) {
      return null;
  }

  return (
    <AnimatePresence mode="wait">
      {isPresent && (
        <motion.div
          className={`fixed inset-0 z-[100] flex items-center justify-center cursor-wait ${isDark ? 'bg-black' : 'bg-white'}`}
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.5, ease: "easeInOut" }
          }}
        >
          {/* Grid Background */}
          <div className={`absolute inset-0 opacity-20 bg-[size:20px_20px] ${
            isDark 
              ? 'bg-[linear-gradient(rgba(0,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.1)_1px,transparent_1px)]' 
              : 'bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)]'
          }`} />
          


          {/* Central Loader Unit */}
          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="relative">
                {/* Outer Rotating Ring */}
                <motion.div 
                    className="w-24 h-24 border-2 border-accent/20 rounded-full border-t-accent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Inner Counter-Rotating Ring */}
                <motion.div 
                    className="absolute inset-2 border-2 border-accent/20 rounded-full border-b-accent"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Center Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <Cpu className="w-8 h-8 text-accent animate-pulse" />
                </div>
            </div>

            {/* Status Text Container */}
            <div className="flex flex-col items-center gap-1">
                <motion.div 
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Terminal className={`w-4 h-4 ${isDark ? 'text-accent/70' : 'text-accent'}`} />
                    <span className="font-mono text-sm font-bold text-accent tracking-widest">
                        INITIALIZING_RUNTIME
                    </span>
                </motion.div>
                
                <motion.div 
                    className="h-1 w-32 bg-accent/20 rounded-full overflow-hidden mt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                     <motion.div 
                        className="h-full bg-accent"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.6, ease: "easeInOut", delay: 0.2 }}
                     />
                </motion.div>
                
                <div className="flex justify-between w-32 mt-1">
                    <span className="font-mono text-[10px] text-accent/50">MEM: OK</span>
                    <span className="font-mono text-[10px] text-accent/50">NET: OK</span>
                </div>
            </div>
          </div>

          {/* Decoration Lines */}
          <div className={`absolute bottom-4 left-4 sm:bottom-10 sm:left-10 flex flex-col gap-1 ${isDark ? 'opacity-100' : 'opacity-50'}`}>
            <div className="w-20 h-[1px] bg-accent/30" />
            <div className="w-10 h-[1px] bg-accent/30" />
          </div>
          
           <div className={`absolute top-4 right-4 sm:top-10 sm:right-10 flex flex-col gap-1 items-end ${isDark ? 'opacity-100' : 'opacity-50'}`}>
            <div className="w-20 h-[1px] bg-accent/30" />
            <div className="w-10 h-[1px] bg-accent/30" />
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
