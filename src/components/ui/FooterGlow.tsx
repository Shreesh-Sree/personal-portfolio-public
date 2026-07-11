'use client';

import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Instagram, Circle, Server, Terminal, Volume2, VolumeX } from 'lucide-react';
import { useTheme } from '@/lib/ThemeContext';
import { useSound } from '@/lib/sound/SoundContext';

export default function FooterGlow() {
    const currentYear = new Date().getFullYear();
    const { theme } = useTheme();
    const isLight = theme === 'light';

    return (
        <footer className="relative w-full pt-20 pb-10 overflow-hidden bg-background text-foreground border-t border-black/5 dark:border-white/5">
            {/* Glowing Horizon Line */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent shadow-[0_0_20px_rgba(193,95,60,0.5)]" />
            
            {/* Ambient Background */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/5 to-transparent dark:from-white/5 dark:to-transparent" />
            
            <div className="container-wide relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
                    
                    {/* Brand Column */}
                    <div className="lg:col-span-4 space-y-6">
                        <Link href="/" className="inline-block group">
                            <h2 className="text-2xl font-black tracking-tighter transition-colors text-black dark:text-white group-hover:text-accent">
                                SHREESH<span className="text-accent">.DEV</span>
                            </h2>
                        </Link>
                        <p className="text-sm text-black/80 dark:text-white/80 max-w-sm leading-relaxed font-mono">
                            {"// CRAFTING DIGITAL EXPERIENCES"}
                            <br />
                            Engineered for performance, designed for impact. pushing the boundaries of the open web.
                        </p>
                        
                        <div className="flex gap-4 pt-2">
                             <SocialLink 
                                href="https://github.com/Shreesh-Sree" 
                                icon={<Github className="w-4 h-4"/>} 
                                label="Github"
                            />
                            <SocialLink 
                                href="https://www.linkedin.com/in/sreesanth-sree" 
                                icon={<Linkedin className="w-4 h-4"/>} 
                                label="LinkedIn"
                            />
                            <SocialLink 
                                href="https://www.instagram.com/shreesh.java/" 
                                icon={<Instagram className="w-4 h-4"/>} 
                                label="Instagram"
                            />
                        </div>
                    </div>

                    {/* Links Column */}
                    <div className="lg:col-span-2 lg:col-start-6">
                         <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-6">
                            Index
                        </h3>
                        <ul className="space-y-4">
                            <FooterLink href="/" label="HOME" />
                            <FooterLink href="/work" label="PROJECTS" />
                            <FooterLink href="/about" label="ABOUT" />
                            <FooterLink href="/thoughts" label="LOGS" />
                        </ul>
                    </div>

                     {/* Connect Column */}
                    <div className="lg:col-span-2">
                         <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-6">
                            Connect
                        </h3>
                        <ul className="space-y-4">
                            <FooterLink href="mailto:shreesh.exe22@gmail.com" label="EMAIL" isExternal />
                            <FooterLink href="/#contact" label="TRANSMISSION" />
                            <FooterLink href="/Resume_Sreesanth_R.pdf" label="RESUME_V2" isExternal download />
                        </ul>
                    </div>

                    {/* Command Terminal Column */}
                    <div className="lg:col-span-3">
                         <div 
                            className="p-6 rounded-xl border border-black/10 dark:border-white/10 backdrop-blur-sm shadow-sm dark:shadow-none overflow-hidden relative group"
                            style={{ backgroundColor: isLight ? '#ffffff' : 'rgba(255, 255, 255, 0.05)' }}
                        >
                            {/* Scanning Line Effect */}
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent h-[200%] w-full animate-[scan_4s_linear_infinite] pointer-events-none" />

                            <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-black/70 dark:text-white/70 mb-4 flex items-center justify-between gap-2 relative z-10">
                                <span className="flex items-center gap-2">
                                     <Terminal className="w-3 h-3 text-accent" />
                                     SYS_HYPERVISOR
                                </span>
                                <SoundToggle />
                            </h3>
                            
                            <div className="space-y-4 relative z-10">
                                {/* Simulated Uptime */}
                                <div className="flex items-center justify-between text-xs font-mono">
                                    <span className="text-black/80 dark:text-white/80">UPTIME</span>
                                    <span className="text-accent font-bold tabular-nums">99.9%</span>
                                </div>

                                {/* Simulated Memory */}
                                <div className="flex items-center justify-between text-xs font-mono">
                                    <span className="text-black/80 dark:text-white/80">MEMORY</span>
                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <div key={i} className={`w-1.5 h-3 rounded-sm ${i < 3 ? 'bg-accent' : 'bg-black/10 dark:bg-white/10'}`} />
                                        ))}
                                    </div>
                                </div>

                                {/* Command Input */}
                                <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5">
                                    <div className="flex items-center gap-2 bg-black/5 dark:bg-black/40 p-2 rounded border border-black/5 dark:border-white/5">
                                         <span className="text-accent text-xs">{">"}</span>
                                         <input 
                                            type="text" 
                                            placeholder="enter_cmd..." 
                                            className="w-full bg-transparent border-none outline-none text-xs font-mono text-black dark:text-white placeholder:text-black/30 dark:placeholder:text-white/30"
                                            disabled // Decorative for now
                                         />
                                         <div className="w-1.5 h-3 bg-accent animate-pulse" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-black/5 dark:border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col md:flex-row items-center gap-4 text-[10px] md:text-xs font-mono text-black/70 dark:text-white/70 uppercase tracking-wider">
                         <span>© {currentYear} SHREESH.DEV</span>
                         <span className="hidden md:block w-px h-3 bg-current opacity-20" />
                         <span>ALL_RIGHTS_RESERVED</span>
                    </div>

                    <div className="flex items-center gap-6 text-[10px] font-mono text-black/70 dark:text-white/70 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                             <Circle className="w-2 h-2 fill-green-500 text-transparent" />
                             <span>SYSTEM_OP: NORMAL</span>
                        </div>
                        <div className="flex items-center gap-2">
                             <Server className="w-3 h-3" />
                             <span>SERVER: IN_BLR</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SoundToggle() {
    const { isMuted, toggleMute, playClick } = useSound();
    
    return (
        <button 
            onClick={() => {
                toggleMute();
                if (isMuted) playClick(); // Play sound immediately after unmuting
            }}
            className="flex items-center gap-2 px-2 py-1 rounded bg-black/5 dark:bg-white/5 hover:bg-accent/10 transition-colors"
            title={isMuted ? "Unmute Audio" : "Mute Audio"}
        >
            {isMuted ? (
                <VolumeX className="w-3 h-3 text-red-400" />
            ) : (
                <Volume2 className="w-3 h-3 text-green-400" />
            )}
            <span className="text-[9px] font-mono uppercase font-bold text-black/50 dark:text-white/50">
                {isMuted ? "OFF" : "ON"}
            </span>
        </button>
    );
}

function SocialLink({ href, icon, label }: { href: string, icon: React.ReactNode, label?: string }) {
    return (
        <a 
            href={href} 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label={label}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-black/5 dark:bg-white/5 border border-transparent hover:border-accent/50 text-black dark:text-white hover:text-accent transition-all duration-300"
        >
            {icon}
        </a>
    );
}

function FooterLink({ href, label, isExternal = false, download = false }: { href: string, label: string, isExternal?: boolean, download?: boolean }) {
    return (
        <li>
            <Link 
                href={href} 
                target={isExternal ? "_blank" : undefined}
                download={download}
                className="group flex items-center gap-2 text-xs font-mono text-black/80 dark:text-white/80 hover:text-accent transition-colors tracking-widest"
                rel={isExternal ? "noopener noreferrer" : undefined}
            >
                <span className="w-1 h-1 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <span>{label}</span>
                {isExternal && <ArrowUpRight className="w-3 h-3 opacity-50" />}
            </Link>
        </li>
    );
}
