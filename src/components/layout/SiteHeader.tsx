 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { Home, Briefcase, FolderKanban, BookOpen } from "lucide-react";
import SkyToggle from "@/components/ui/sky-toggle";
import { useTheme } from '@/lib/ThemeContext';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { label: "home", href: "/", icon: Home },
  { label: "work", href: "/work", icon: FolderKanban },
  { label: "about", href: "/about", icon: Briefcase },
  { label: "thoughts", href: "/thoughts", icon: BookOpen },
];

export function SiteHeader() {
  const pathname = usePathname();

  const activeHref = useMemo(() => {
    if (!pathname) return "/";
    if (pathname === "/") return "/";
    const match = NAV_ITEMS.find((item) => item.href !== "/" && pathname.startsWith(item.href));
    return match?.href || "/";
  }, [pathname]);

  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Check if we are on a single thought page (sidebar is visible)
  const isPostPage = pathname?.startsWith("/thoughts/") && pathname !== "/thoughts";

  return (
    <>{/* Desktop Only - Command Dock Navbar */}
      <nav 
        className={`hidden lg:block fixed bottom-8 z-50 transition-all duration-500 ease-out`}
        style={{ 
            left: isPostPage ? 'calc(50% - 210px)' : '50%',
            transform: 'translateX(-50%)'
        }}
      >
        <div 
          className="flex items-center gap-1 p-1.5 backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-lg shadow-2xl transition-colors duration-500"
          style={{ backgroundColor: isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.8)' }}
        >
            {/* System Status Indicator */}
            <div className="px-3 border-r border-black/10 dark:border-white/10 flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full animate-pulse bg-accent`} />
                <span className="text-[10px] font-mono text-black dark:text-white/70 tracking-widest">SYS.ONLINE</span>
            </div>

            {/* Navigation Items - PARALLELOGRAM STYLE */}
            <div className="flex items-center gap-1 mx-1">
              {NAV_ITEMS.map((item, i) => {
                const isActive = activeHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative group"
                  >
                    <div className={`
                        transform -skew-x-12
                        lg:px-6 xl:px-8 py-2.5 flex items-center gap-2 transition-all duration-300 border border-transparent
                        ${isActive ? "bg-black/5 dark:bg-white/10 text-black dark:text-white border-black/5 dark:border-white/10" : "text-black dark:text-white/70 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"}
                    `}>
                        <div className="transform skew-x-12 flex items-center gap-2">
                           <span className="text-[10px] font-mono opacity-50">0{i + 1}</span>
                           <span className="text-xs font-bold tracking-widest uppercase">{item.label}</span>
                        </div>
                        
                        {/* Active Indicator & Hover Glitch */}
                        {isActive && (
                            <motion.div
                                layoutId="activeDeskTab"
                                className="absolute inset-0 border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 -z-10"
                            />
                        )}
                        {isActive && (
                             <div className="absolute bottom-0 left-2 right-2 h-[2px] bg-accent shadow-[0_0_8px_rgba(var(--accent-rgb),0.5)] transform skew-x-12" />
                        )}
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Separator */}
            <div className="w-px h-6 bg-black/10 dark:bg-white/10 mx-1" />

            {/* Settings / Toggle */}
            <div className="px-1">
                <SkyToggle />
            </div>
        </div>
        
        {/* HUD Decor Lines */}
        <div className="absolute -bottom-2 left-4 right-4 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      </nav>
    </>
  );
}
