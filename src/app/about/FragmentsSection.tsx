"use client";

import { useState, useEffect } from "react";
import { GravityContainer } from "@/components/motion";
import { Reveal } from "@/components/layout";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";

interface Fragment {
    id: string;
    marker: string;
    content: string;
    offsetX: string;
    offsetY: number;
}

interface FragmentsSectionProps {
    fragments: Fragment[];
}

/**
 * FragmentsSection - Client component for animated fragments
 * Uses "use client" because of window access and GravityContainer
 */
export function FragmentsSection({ fragments }: FragmentsSectionProps) {
    const reducedMotion = useReducedMotion();

    return (
        <section className="relative py-16 md:py-24">
            <div className="container-wide">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {fragments.map((fragment, index) => (
                        <FragmentCard
                            key={fragment.id}
                            fragment={fragment}
                            index={index}
                            reducedMotion={reducedMotion}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

interface FragmentCardProps {
    fragment: Fragment;
    index: number;
    reducedMotion: boolean;
}

function FragmentCard({ fragment, index, reducedMotion }: FragmentCardProps) {
    const [shouldOffset, setShouldOffset] = useState(false);

    useEffect(() => {
        if (!reducedMotion && window.innerWidth >= 768) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setShouldOffset(true);
        }
    }, [reducedMotion]);

    return (
        <Reveal mode="slide" direction="up" delay={index * 0.1}>
            <article
                className="relative md:w-full group"
                style={{
                    marginTop: shouldOffset ? `${fragment.offsetY}px` : 0
                }}
            >
                <div className="absolute -inset-0.5 bg-gradient-to-br from-black/5 to-transparent dark:from-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg blur-sm" />
                
                <div className="relative h-full p-6 md:p-8 !bg-white dark:!bg-zinc-900/90 backdrop-blur-sm border border-black/10 dark:border-white/10 rounded-lg overflow-hidden transition-all duration-300 hover:border-accent/30 shadow-sm dark:shadow-none">
                     {/* Corner accents */}
                     <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-black/20 dark:border-white/20 group-hover:border-accent/50 transition-colors" />
                     <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-black/20 dark:border-white/20 group-hover:border-accent/50 transition-colors" />

                    <div className="flex items-center gap-3 mb-6">
                        <span className="font-mono text-[10px] text-accent font-bold tracking-widest uppercase px-2 py-1 border border-accent/20 rounded bg-accent/5">
                            LOG_0{index + 1}
                        </span>
                        <div className="h-px flex-1 bg-black/5 dark:bg-white/5" />
                        <span className="font-mono text-[10px] text-black/70 dark:text-white/70 uppercase tracking-wider">
                            {fragment.marker}
                        </span>
                    </div>

                    <GravityContainer resistance="light">
                        <p className="text-sm md:text-lg text-black/80 dark:text-white/80 font-light leading-relaxed">
                            {fragment.content}
                        </p>
                    </GravityContainer>
                </div>
            </article>
        </Reveal>
    );
}
