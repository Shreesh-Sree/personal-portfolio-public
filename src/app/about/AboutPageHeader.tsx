"use client";

import { Reveal } from "@/components/layout";

/**
 * AboutPageHeader - Client component for animated header
 * Unified terminal aesthetic matching Thoughts and Work pages
 */
export function AboutPageHeader() {
    return (
        <section className="relative overflow-hidden">
            {/* Spacer to clear navigation */}
            <div className="h-32 md:h-40" />
            
            <div className="container-wide relative z-10 flex flex-col items-center text-center pb-24 md:pb-32">
                
                {/* System Badge */}
                <Reveal mode="fade">
                    <div className="mb-12">
                        <div className="inline-block px-4 py-1 border border-accent/30 bg-accent/10">
                            <span className="font-mono text-[10px] text-accent uppercase tracking-[0.25em] font-bold">
                                IDENTITY_VERIFIED
                            </span>
                        </div>
                    </div>
                </Reveal>

                {/* Main Title */}
                <Reveal mode="slide" direction="up" delay={0.1}>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-4 max-w-4xl mx-auto">
                        <span className="block text-black dark:text-white">Fragments of</span>
                        <span className="block text-black/50 dark:text-white/50">
                            a working mind.
                        </span>
                    </h1>
                </Reveal>

                {/* Terminal Commands */}
                <Reveal mode="slide" direction="up" delay={0.2}>
                    <div className="mt-12 space-y-2 font-mono text-xs md:text-sm text-left max-w-md mx-auto">
                        <div className="text-black/60 dark:text-white/60">
                            <span className="text-accent mr-2">&gt;</span>
                            INITIALIZING BIO_METRICS...
                        </div>
                        <div className="text-black/60 dark:text-white/60">
                            <span className="text-accent mr-2">&gt;</span>
                            SUBJECT: CREATIVE_DEVELOPER
                        </div>
                        <div className="text-black/60 dark:text-white/60">
                            <span className="text-accent mr-2">&gt;</span>
                            STATUS: <span className="text-green-500">ONLINE</span>
                        </div>
                    </div>
                </Reveal>

                {/* Decorative Grid Background */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-[0.03] dark:opacity-[0.05]" 
                         style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
                    />
                </div>
            </div>
            
            {/* Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
        </section>
    );
}
