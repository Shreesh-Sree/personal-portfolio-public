"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-void relative overflow-hidden p-6">
      {/* Background Noise */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('/noise.png')] mix-blend-overlay" />
      
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-lg w-full">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5, ease: "easeOut" }}
           className="border border-red-500/20 bg-black/40 backdrop-blur-md rounded-lg overflow-hidden"
        >
          {/* Header */}
          <div className="bg-red-500/10 border-b border-red-500/20 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <span className="font-mono text-xs text-red-500 font-bold tracking-widest uppercase">
                System_Critical_Error
              </span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Error Code Display */}
            <div className="space-y-2">
              <h1 className="text-6xl md:text-8xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-br from-red-500 to-red-900 select-none">
                404
              </h1>
              <div className="h-px w-full bg-red-500/20" />
              <p className="font-mono text-sm text-red-400/80">
                FATAL_EXCEPTION: TARGET_COORDINATES_NOT_FOUND
              </p>
            </div>

            {/* Message */}
            <div className="space-y-4 font-mono text-sm text-white/60">
              <p>
                The requested resource could not be located in the current memory sector. The link may be corrupted or the file has been purged.
              </p>
              <div className="bg-black/40 p-3 rounded border border-white/5 font-mono text-xs text-green-500/80">
                <span className="text-white/30 mr-2">$</span>
                <span className="typing-effect">initiating_recovery_mode...</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/" className="flex-1">
                <button className="w-full group relative px-6 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-mono text-xs uppercase tracking-widest transition-all duration-300">
                  <span className="flex items-center justify-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                    Reboot_System
                  </span>
                  {/* Glitch Overlay on Hover */}
                  <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 mix-blend-overlay transition-opacity" />
                </button>
              </Link>
              
              <button 
                onClick={() => window.history.back()}
                className="flex-1 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white font-mono text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Return
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-black/60 p-2 text-center border-t border-white/5">
            <span className="font-mono text-[10px] text-white/20 uppercase tracking-[0.2em]">
              Error_Code: 0x404_VOID
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
