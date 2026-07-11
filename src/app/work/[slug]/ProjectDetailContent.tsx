"use client";

import Link from "next/link";
import { Reveal } from "@/components/layout";
import { ScaleTouch } from "@/components/motion/ScaleTouch";
import { Project } from "@/lib/supabase/types";
import { Github, Globe, ArrowLeft, Share2, Terminal, Code2, ExternalLink, Users, Maximize2 } from "lucide-react";
import { FileTree } from "@/components/work/FileTree";
import { useToast } from "@/components/ui/Toast";

interface ProjectDetailContentProps {
    project: Project;
    content?: React.ReactNode;
}

/**
 * Render a terminal-styled project detail page with actions, preview, and team information.
 *
 * Renders project metadata (title, subtitle, year, skills), action controls (live demo, source, share),
 * an optional live preview iframe and GitHub file tree in a sticky sidebar, and an article area for
 * supplied content. Handles copying the current page URL to the clipboard and shows success or error
 * toasts via the toast system.
 *
 * @param project - Project data used to populate the page (title, subtitle, year, skills, live_url, github_url, developers, etc.)
 * @param content - Optional MDX/React content to render in the main article area
 * @returns A React element containing the complete project detail layout
 */
export function ProjectDetailContent({ project, content }: ProjectDetailContentProps) {
    const { showToast } = useToast();

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            showToast("Link copied to clipboard!", "success");
        } catch {
            showToast("Failed to copy link", "error");
        }
    };

    return (
        <div className="container-wide pt-8 md:pt-16 lg:pt-20 relative z-10 px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                
                {/* Main Content Column (Left) */}
                <div className="lg:col-span-7">
                    {/* Header Section */}
                    <section className="mb-12">
                        {/* Terminal-style header */}
                        <Reveal mode="fade">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                    <Code2 className="w-5 h-5 text-accent" />
                                </div>
                                <span className="font-mono text-xs text-accent uppercase tracking-widest">
                                    PROJECT_MODULE
                                </span>
                                <div className="flex-grow h-px bg-gradient-to-r from-accent/30 to-transparent max-w-xs" />
                                {project.year && (
                                    <span className="font-mono text-xs text-black/70 dark:text-white/70 uppercase">
                                        {project.year}
                                    </span>
                                )}
                            </div>
                        </Reveal>

                        {/* Skills/Tech Stack */}
                        {project.skills && project.skills.length > 0 && (
                            <Reveal mode="slide" direction="up" delay={0.1}>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.skills.map(skill => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1.5 text-[10px] uppercase tracking-widest font-mono font-medium bg-accent/10 text-accent border border-accent/20"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </Reveal>
                        )}

                        {/* Title */}
                        <Reveal mode="slide" direction="up" delay={0.15}>
                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-6 text-black dark:text-white">
                                {project.title}
                            </h1>
                        </Reveal>

                        {/* Subtitle */}
                        {project.subtitle && (
                            <Reveal mode="slide" direction="up" delay={0.2}>
                                <p className="text-base md:text-lg text-black/80 dark:text-white/60 leading-relaxed mb-8 font-mono">
                                    {project.subtitle}
                                </p>
                            </Reveal>
                        )}

                        {/* Project Actions Bar (Unified) */}
                        <Reveal mode="slide" direction="up" delay={0.25}>
                            <div className="flex flex-col gap-6 mb-8">
                                {/* Action Buttons Grid - Mobile Optimized */}
                                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                                    {/* Live Demo - Primary Action (Full Width on Mobile) */}
                                    {project.live_url && (
                                         <ScaleTouch>
                                            <a
                                                href={project.live_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="col-span-2 sm:col-span-auto flex items-center justify-center gap-2 px-5 h-11 bg-accent text-white font-mono text-xs uppercase tracking-widest hover:bg-accent/90 transition-all rounded-sm shadow-lg shadow-accent/20 border border-transparent w-full sm:w-auto"
                                            >
                                                <Globe className="w-4 h-4" />
                                                <span>Launch_Demo</span>
                                            </a>
                                        </ScaleTouch>
                                    )}

                                    {/* Github - Secondary Action */}
                                    {project.github_url ? (
                                        <ScaleTouch className="col-span-1 sm:col-span-auto flex-1 sm:flex-none">
                                            <a
                                                href={project.github_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-center gap-2 px-4 h-11 !bg-white dark:!bg-zinc-900 border border-black/10 dark:border-white/10 hover:border-accent/50 transition-all rounded-sm group w-full"
                                            >
                                                <Github className="w-4 h-4 text-black/60 dark:text-white/60 group-hover:text-accent" />
                                                <span className="font-mono text-xs uppercase tracking-widest text-black/60 dark:text-white/60 group-hover:text-accent transition-colors">Source</span>
                                            </a>
                                        </ScaleTouch>
                                    ) : (
                                        <div className="col-span-1 sm:col-span-auto flex items-center justify-center gap-2 px-4 h-11 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-sm opacity-60 cursor-not-allowed flex-1 sm:flex-none">
                                            <Github className="w-4 h-4" />
                                            <span className="font-mono text-xs uppercase tracking-widest">Private</span>
                                        </div>
                                    )}

                                    {/* Share Button - Tertiary Action */}
                                    <button
                                        onClick={handleShare}
                                        className="col-span-1 sm:col-span-auto flex items-center justify-center gap-2 px-4 h-11 !bg-white dark:!bg-zinc-900 border border-black/10 dark:border-white/10 hover:border-accent/50 transition-all rounded-sm group active:scale-95 flex-1 sm:flex-none"
                                    >
                                        <Share2 className="w-4 h-4 text-black/60 dark:text-white/60 group-hover:text-accent" />
                                        <span className="font-mono text-xs uppercase tracking-widest text-black/60 dark:text-white/60 group-hover:text-accent transition-colors">Share</span>
                                    </button>
                                </div>

                                {/* Devs - Redesigned Card */}
                                {project.developers && project.developers.length > 0 && (
                                     <div className="flex flex-col gap-3 p-4 !bg-black/[0.02] dark:!bg-white/[0.02] border border-black/10 dark:border-white/10 rounded-sm w-full">
                                        {/* Header */}
                                        <div className="flex items-center gap-2 opacity-60">
                                            <Users className="w-3.5 h-3.5" />
                                            <span className="font-mono text-[10px] uppercase tracking-widest text-black dark:text-white">Project_Team</span>
                                        </div>
                                        
                                        {/* Content */}
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                             {project.developers.map((dev, i) => (
                                                <a
                                                    key={i}
                                                    href={dev.linkedin}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group/dev flex items-center gap-2"
                                                >
                                                    <span className="font-mono text-xs font-medium uppercase tracking-wide text-black/80 dark:text-white/80 group-hover/dev:text-accent transition-colors">
                                                        {dev.name}
                                                    </span>
                                                    {/* Decorative slash only if not last */}
                                                    {i < project.developers!.length - 1 && (
                                                        <span className="text-black/10 dark:text-white/10 select-none">/</span>
                                                    )}
                                                </a>
                                             ))}
                                        </div>
                                     </div>
                                )}
                            </div>
                        </Reveal>
                    </section>

                    {/* Content separator */}
                    <div className="flex items-center gap-4 mb-12">
                        <div className="flex items-center gap-2">
                            <Terminal className="w-4 h-4 text-accent/50" />
                            <span className="font-mono text-[10px] text-accent/50 uppercase tracking-widest">
                                PROJECT_DETAILS
                            </span>
                        </div>
                        <div className="flex-grow h-px bg-black/10 dark:bg-white/10" />
                    </div>

                    {/* Content Section */}
                    {content && (
                        <Reveal mode="fade" delay={0.3}>
                            <article className="max-w-none">
                                <div className="mdx-content prose prose-neutral dark:prose-invert prose-lg max-w-none">
                                    {content}
                                </div>
                            </article>
                        </Reveal>
                    )}


                </div>

                {/* Sidebar (Right, Desktop Only) */}
                <aside className="hidden lg:block lg:col-span-5 relative">
                    <div className="sticky top-24 space-y-6">
                        {/* Live Preview Window */}
                        {project.live_url && (
                             <Reveal mode="fade" delay={0.2} className="relative z-10">
                                <div className="border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 overflow-hidden rounded-sm shadow-2xl mb-6">
                                    {/* Window Header */}
                                    <div className="flex items-center justify-between px-3 py-2 bg-black/10 dark:bg-white/10 border-b border-black/5 dark:border-white/5">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-red-500/80" />
                                            <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
                                            <div className="w-2 h-2 rounded-full bg-green-500/80" />
                                        </div>
                                        <div className="flex items-center gap-2 opacity-50">
                                            <Globe className="w-3 h-3" />
                                            <span className="font-mono text-[10px] tracking-wider">LIVE_PREVIEW_SESSION</span>
                                        </div>
                                    </div>
                                    
                                    {/* Iframe Container */}
                                    <div className="aspect-video bg-white relative group w-full">
                                        <iframe 
                                            src={project.live_url} 
                                            className="absolute top-0 left-0 w-[200%] h-[200%] border-0 transform scale-50 origin-top-left"
                                            title="Project Preview"
                                            loading="lazy"
                                        />
                                        
                                        {/* Overlay with Launch Button */}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
                                            <a 
                                                href={project.live_url} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-6 py-3 bg-accent text-white font-mono text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-lg"
                                            >
                                                <span>Launch_Fullscreen</span>
                                                <Maximize2 className="w-3 h-3" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                             </Reveal>
                        )}

                        {/* GitHub Repo Tree Structure */}
                        {project.github_url && (
                             <Reveal mode="fade" delay={0.3} className="relative z-10">
                                <div className="border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 overflow-hidden rounded-sm shadow-2xl">
                                    {/* Window Header */}
                                    <div className="flex items-center justify-between px-3 py-2 bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-black/40 dark:bg-white/40" />
                                            <div className="w-2 h-2 rounded-full bg-black/20 dark:bg-white/20" />
                                        </div>
                                        <div className="flex items-center gap-2 opacity-70">
                                            <Github className="w-3 h-3" />
                                            <span className="font-mono text-[10px] tracking-wider">PROJECT_STRUCTURE</span>
                                        </div>
                                        <a 
                                            href={project.github_url} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 text-[10px] font-mono text-accent hover:text-accent/80 transition-colors"
                                        >
                                            <span>VIEW_REPO</span>
                                            <ExternalLink className="w-2.5 h-2.5" />
                                        </a>
                                    </div>
                                    
                                    {/* FileTree Container */}
                                    <div className="min-h-[300px] max-h-[500px]">
                                        <FileTree githubUrl={project.github_url} />
                                    </div>
                                </div>
                             </Reveal>
                        )}
                    </div>
                </aside>
            </div>

            {/* Footer - Full Width */}
            <div className="mt-16 md:mt-24 pt-8 border-t border-black/10 dark:border-white/10">
                 {/* End marker */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="flex-grow h-px bg-black/10 dark:bg-white/10" />
                    <span className="font-mono text-[10px] text-black/60 dark:text-white/60 uppercase tracking-widest">
                        END_OF_MODULE
                    </span>
                    <div className="flex-grow h-px bg-black/10 dark:bg-white/10" />
                </div>
                 {/* Navigation */}
                <div className="flex justify-between items-center">
                    <Link
                        href="/work"
                        className="group flex items-center gap-3 px-5 py-3 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-accent/50 hover:text-accent transition-all"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-mono text-xs uppercase tracking-widest">
                            Back_To_Index
                        </span>
                    </Link>

                     <button
                        onClick={handleShare}
                        className="group flex items-center gap-3 px-5 py-3 bg-accent text-white hover:bg-accent/90 transition-all"
                    >
                        <Share2 className="w-4 h-4" />
                        <span className="font-mono text-xs uppercase tracking-widest">
                            Share
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}