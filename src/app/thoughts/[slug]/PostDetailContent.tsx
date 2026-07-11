"use client";

import Link from "next/link";
import { Reveal } from "@/components/layout";
import { formatDate } from "@/lib/utils/date";
import { Terminal, Clock, ArrowLeft, Share2, BookOpen } from "lucide-react";
import { Post } from "@/lib/supabase/types";
import { TableOfContents } from "@/components/thoughts/TableOfContents";
import { SystemStats } from "@/components/thoughts/SystemStats";

interface PostDetailContentProps {
    post: Post;
    content: React.ReactNode;
}

/**
 * PostDetailContent - Client component for animated post details
 * Layout: Documentation Style (Fixed Right Sidebar + Standard Window Scroll)
 */
export function PostDetailContent({ post, content }: PostDetailContentProps) {
    const handleShare = async () => {
        if (navigator.share) {
            await navigator.share({
                title: post.title,
                text: post.excerpt || "",
                url: window.location.href,
            });
        } else {
            await navigator.clipboard.writeText(window.location.href);
            alert("Link copied to clipboard!");
        }
    };

    return (
        <div className="relative min-h-screen">
            {/* Main Content Wrapper - Padded on desktop to make room for fixed sidebar */}
            <div className="w-full lg:pr-[420px]">
                <div className="container pt-24 md:pt-32 pb-24 px-6 md:px-12 mx-auto max-w-4xl">
                    
                    {/* Header Section */}
                    <section className="mb-12 md:mb-16">
                        {/* Terminal-style header */}
                        <Reveal mode="fade">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                    <Terminal className="w-5 h-5 text-accent" />
                                </div>
                                <span className="font-mono text-xs text-accent uppercase tracking-widest">
                                    LOG_ENTRY
                                </span>
                                <div className="flex-grow h-px bg-gradient-to-r from-accent/30 to-transparent" />
                            </div>
                        </Reveal>

                        {/* Meta info bar */}
                        <Reveal mode="slide" direction="up" delay={0.1}>
                            <div className="flex flex-wrap items-center gap-4 mb-8 font-mono text-xs">
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                                    <span className="text-accent">ID:</span>
                                    <span className="text-black/60 dark:text-white/60 uppercase">
                                        {post.slug.slice(0, 8)}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                                    <span className="text-accent">DATE:</span>
                                    <span className="text-black/70 dark:text-white/60" suppressHydrationWarning>
                                        {formatDate(post.published_at)}
                                    </span>
                                </div>
                                {post.read_time && (
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                                        <Clock className="w-3 h-3 text-accent" />
                                        <span className="text-black/70 dark:text-white/60">{post.read_time}</span>
                                    </div>
                                )}
                            </div>
                        </Reveal>

                        {/* Title */}
                        <Reveal mode="slide" direction="up" delay={0.15}>
                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-6 text-black dark:text-white">
                                {post.title}
                            </h1>
                        </Reveal>

                        {/* Excerpt */}
                        {post.excerpt && (
                            <Reveal mode="slide" direction="up" delay={0.2}>
                                <p className="text-base md:text-lg text-black/60 dark:text-white/60 leading-relaxed max-w-3xl mb-8">
                                    {post.excerpt}
                                </p>
                            </Reveal>
                        )}

                        {/* Tags */}
                        {post.tags && post.tags.length > 0 && (
                            <Reveal mode="slide" direction="up" delay={0.25}>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {post.tags.map(tag => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-[10px] uppercase tracking-widest font-mono font-medium bg-accent/10 text-accent border border-accent/20"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </Reveal>
                        )}

                        {/* Action buttons */}
                        <Reveal mode="fade" delay={0.3}>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={handleShare}
                                    className="group flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-widest bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-accent/50 hover:text-accent transition-all"
                                >
                                    <Share2 className="w-3 h-3" />
                                    <span>Share_Log</span>
                                </button>
                            </div>
                        </Reveal>
                    </section>

                    {/* Content separator */}
                    <div className="flex items-center gap-4 mb-12">
                        <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-accent/50" />
                            <span className="font-mono text-[10px] text-accent/50 uppercase tracking-widest">
                                CONTENT_START
                            </span>
                        </div>
                        <div className="flex-grow h-px bg-black/10 dark:bg-white/10" />
                    </div>

                    {/* Content Section */}
                    <Reveal mode="fade" delay={0.3}>
                        <article className="max-w-none">
                            <div className="mdx-content prose prose-neutral dark:prose-invert prose-lg max-w-none">
                                {content}
                            </div>
                        </article>
                    </Reveal>

                    {/* Footer */}
                    <div className="mt-16 md:mt-24 pt-8 border-t border-black/10 dark:border-white/10">
                        {/* End marker */}
                        <div className="flex items-center gap-4 mb-8">
                            <div className="flex-grow h-px bg-black/10 dark:bg-white/10" />
                            <span className="font-mono text-[10px] text-black/50 dark:text-white/30 uppercase tracking-widest">
                                END_OF_LOG
                            </span>
                            <div className="flex-grow h-px bg-black/10 dark:bg-white/10" />
                        </div>

                        {/* Navigation */}
                        <div className="flex justify-between items-center">
                            <Link
                                href="/thoughts"
                                className="group flex items-center gap-3 px-5 py-3 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-accent/50 hover:text-accent transition-all"
                            >
                                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                <span className="font-mono text-xs uppercase tracking-widest">
                                    Return_To_Logs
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
            </div>

            {/* Fixed Sidebar - Pinned to Right Viewport Edge (Static - doesn't move on scroll) */}
            <aside className="hidden lg:flex fixed top-0 right-0 h-screen w-[420px] bg-background/95 backdrop-blur-md border-l border-black/10 dark:border-white/10 flex-col p-8 z-[60]">
                {/* Fixed Top Section: System Stats */}
                <div className="mt-4 shrink-0 animate-in fade-in slide-in-from-right-4 duration-1000">
                    <SystemStats />
                </div>

                {/* Scrollable Bottom Section: Table of Contents Container */}
                <div className="flex-1 min-h-0 mt-8 overflow-y-auto overflow-x-hidden">
                    <TableOfContents />
                </div>
            </aside>
        </div>
    );
}
