"use client";

import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import { useDeviceCapabilities } from "@/lib/hooks/useDeviceCapabilities";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: string;
  glowOpacity?: number;
  borderRadius?: number;
}

export function GlowCard({
  children,
  className,
  glowColor = "#c15f3c",
  borderRadius = 16,
  ...props
}: GlowCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const { hasTouch, isMobile, isLowEnd } = useDeviceCapabilities();
  
  // Optimization: Disable glow effect entirely on touch/mobile/low-end devices
  // This saves main thread from mouse move events and GPU from expensive gradient compositing
  const shouldDisableGlow = hasTouch || isMobile || isLowEnd;

  // CRITICAL: useMotionTemplate MUST be called unconditionally (hooks rule)
  const background = useMotionTemplate`
    radial-gradient(
      650px circle at ${mouseX}px ${mouseY}px,
      ${glowColor}33,
      transparent 80%
    )
  `;
  
  const backgroundSmall = useMotionTemplate`
    radial-gradient(
      100px circle at ${mouseX}px ${mouseY}px,
      ${glowColor}10,
      transparent 80%
    )
  `;

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    if (shouldDisableGlow) return;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      ref={cardRef}
      className={cn(
        "group relative overflow-hidden bg-ash/5 border border-white/5",
        className
      )}
      onMouseMove={handleMouseMove}
      style={{ borderRadius }}
      {...props}
    >
      {!shouldDisableGlow && (
        <>
          <motion.div
            className="pointer-events-none absolute -inset-px transition opacity-0 group-hover:opacity-100"
            style={{
              background,
              borderRadius,
            }}
          />
          <motion.div
            className="pointer-events-none absolute -inset-px transition opacity-0 group-hover:opacity-100"
            style={{
              background: backgroundSmall,
              borderRadius,
            }}
          />
        </>
      )}
      <div className="relative h-full">{children}</div>
    </div>
  );
}
