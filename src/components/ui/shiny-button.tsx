"use client"

import type React from "react"
import Link from "next/link"

interface ShinyButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  href?: string
  type?: "button" | "submit" | "reset"
  disabled?: boolean
  size?: "sm" | "default" | "lg"
  fullWidth?: boolean
}

export function ShinyButton({ 
  children, 
  onClick, 
  className = "",
  href,
  type = "button",
  disabled = false,
  size = "default",
  fullWidth = false
}: ShinyButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3.5 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const widthClass = fullWidth ? "w-full" : "";

  const content = (
    <div className={`glass-button-wrap cursor-pointer rounded-full ${widthClass} ${className}`}>
      <button 
        className={`glass-button relative isolate cursor-pointer rounded-full font-medium transition-all ${sizeClasses[size]} ${widthClass}`}
        onClick={onClick}
        type={type}
        disabled={disabled}
      >
        <span className={`glass-button-text relative block select-none tracking-tighter flex items-center justify-center gap-2`}>
          {children}
        </span>
      </button>
      <div className="glass-button-shadow rounded-full"></div>
    </div>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={`inline-block ${widthClass}`}>
        {content}
      </Link>
    );
  }

  return content;
}
