"use client";

import { ReactNode } from "react";
import { Reveal } from "@/components/layout";
import { ScaleTouch } from "@/components/motion/ScaleTouch";

interface AnimatedRevealProps {
    children: ReactNode;
    index?: number;
}

/**
 * AnimatedReveal - Minimal client component for scroll animations
 * This is the ONLY client component needed for the blog posts list.
 * All other components remain Server Components.
 */
export function AnimatedReveal({ children, index = 0 }: AnimatedRevealProps) {
    return (
        <Reveal mode="slide" direction="up" delay={index * 0.05}>
            <ScaleTouch className="w-full">
                {children}
            </ScaleTouch>
        </Reveal>
    );
}
