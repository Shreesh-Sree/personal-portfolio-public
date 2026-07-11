"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Lightbulb, User, Briefcase } from "lucide-react";
import SkyToggle from "@/components/ui/sky-toggle";

/**
 * Mobile bottom navigation bar that provides quick links and a theme toggle for small screens.
 *
 * Renders a fixed, centered navigation container with icon-based links for Home, Work, Thoughts, and About.
 * The current route is highlighted with a scaled icon and a small circular indicator; a vertical divider separates
 * the navigation items from the SkyToggle theme control.
 *
 * @returns A React element rendering the fixed bottom navigation bar with navigation icons, active-state indicator, divider, and theme toggle.
 */
export default function MobileBottomNav() {
    const pathname = usePathname();

    const navItems = [
        { href: "/", label: "Home", icon: Home },
        { href: "/work", label: "Work", icon: Briefcase },
        { href: "/thoughts", label: "Thoughts", icon: Lightbulb },
        { href: "/about", label: "About", icon: User },
    ];

    // const { theme } = useTheme(); // Removed as unused

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm md:hidden">
            <nav className="flex items-center justify-between px-6 py-4 !bg-white dark:!bg-zinc-900/95 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-2xl rounded-sm">
                
                {/* Corner Accents Removed */}

                {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-label={item.label}
                            className={`relative flex items-center justify-center p-2 transition-all duration-300 group`}
                        >
                            <div className={`relative flex flex-col items-center gap-1 ${
                                isActive ? "text-accent" : "text-black/70 dark:text-white/70"
                            }`}>
                                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                                
                                {isActive && (
                                    <span className="absolute -bottom-3 w-1 h-1 rounded-full bg-accent shadow-[0_0_5px_var(--accent-primary)]" />
                                )}
                            </div>
                        </Link>
                    );
                })}

                {/* Vertical Divider */}
                <div className="w-px h-6 bg-black/10 dark:bg-white/10 mx-2" />

                {/* Theme Toggle Button */}
                <div>
                    <SkyToggle />
                </div>
            </nav>
        </div>
    );
}