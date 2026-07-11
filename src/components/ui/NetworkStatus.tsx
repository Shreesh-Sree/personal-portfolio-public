"use client";

import { useEffect, useState } from "react";
import { Wifi, Lock, Activity, Server, Shield } from "lucide-react";
import { Reveal } from "@/components/layout";

export function NetworkStatus() {
    const [latency, setLatency] = useState(24);
    
    // Simulate latency fluctuation
    useEffect(() => {
        const interval = setInterval(() => {
            setLatency(prev => {
                const change = Math.floor(Math.random() * 5) - 2;
                const newValue = prev + change;
                return Math.max(12, Math.min(45, newValue));
            });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Reveal mode="slide" direction="left" delay={0.4} className="w-full h-full">
            <div className="w-full h-full p-6 lg:p-8 border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/50 rounded-2xl backdrop-blur-md relative overflow-hidden group hover:border-accent/30 transition-all duration-500">
                
                {/* Header */}
                <div className="flex items-center justify-between mb-8 border-b border-black/5 dark:border-white/5 pb-4">
                    <div className="flex items-center gap-3">
                        <Activity className="w-4 h-4 text-accent animate-pulse" />
                        <span className="text-xs font-mono font-bold tracking-[0.2em] text-black dark:text-white">SYSTEM_STATUS</span>
                    </div>
                    <div className="flex items-center gap-2 px-2 py-1 bg-green-500/10 rounded-full border border-green-500/20">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                        <span className="text-[9px] font-mono font-bold text-green-600 dark:text-green-400 tracking-wider">ONLINE</span>
                    </div>
                </div>

                {/* Grid Stats */}
                <div className="grid grid-cols-2 gap-y-8 gap-x-4">
                    
                    {/* Latency */}
                    <div className="space-y-2">
                        <span className="text-[9px] font-mono text-black/70 dark:text-white/70 uppercase tracking-widest flex items-center gap-2">
                            <Wifi className="w-3 h-3" />
                            Latency
                        </span>
                        <div className="flex items-baseline gap-1 text-black dark:text-white">
                            <span className="text-3xl font-bold tracking-tighter tabular-nums">{latency}</span>
                            <span className="text-xs font-mono text-black/50 dark:text-white/50">ms</span>
                        </div>
                    </div>

                    {/* Encryption */}
                    <div className="space-y-2">
                        <span className="text-[9px] font-mono text-black/70 dark:text-white/70 uppercase tracking-widest flex items-center gap-2">
                            <Lock className="w-3 h-3" />
                            Encryption
                        </span>
                        <div className="flex items-baseline gap-1 text-black dark:text-white">
                            <span className="text-xl font-bold tracking-tight">AES-256</span>
                            <span className="text-[10px] font-mono text-accent bg-accent/10 px-1 rounded ml-1">GCM</span>
                        </div>
                    </div>

                    {/* Uplink */}
                    <div className="space-y-2">
                        <span className="text-[9px] font-mono text-black/70 dark:text-white/70 uppercase tracking-widest flex items-center gap-2">
                            <Server className="w-3 h-3" />
                            Uplink ID
                        </span>
                        <div className="text-xs font-mono text-black/80 dark:text-white/80 border border-black/10 dark:border-white/10 rounded px-2 py-1 inline-block bg-black/5 dark:bg-white/5">
                            TUNNEL_04
                        </div>
                    </div>

                    {/* Protocol */}
                     <div className="space-y-2">
                        <span className="text-[9px] font-mono text-black/70 dark:text-white/70 uppercase tracking-widest flex items-center gap-2">
                            <Shield className="w-3 h-3" />
                            Protocol
                        </span>
                        <div className="text-xs font-mono text-black/80 dark:text-white/80 border border-black/10 dark:border-white/10 rounded px-2 py-1 inline-block bg-black/5 dark:bg-white/5">
                            TLS v1.3
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-12 -right-12 p-8 opacity-[0.03] dark:opacity-[0.05] pointer-events-none rotate-12">
                    <Activity className="w-48 h-48" />
                </div>
                
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-accent/50" />
                <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-accent/50" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-accent/50" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-accent/50" />
                
                {/* Scanline */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent h-[2px] w-full animate-scan pointer-events-none opacity-50" />

            </div>
        </Reveal>
    );
}
