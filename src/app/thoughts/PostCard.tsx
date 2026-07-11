import Link from "next/link";

import { Post } from "@/lib/supabase/types";
import { AnimatedReveal } from "./AnimatedReveal";

interface PostCardProps {
    post: Post;
    index: number;
}

/**
 * PostCard - Server Component for blog post cards
 * No "use client" - renders static HTML on the server
 * Animation wrapper is a separate client component
 */
export function PostCard({ post, index }: PostCardProps) {
    return (
        <AnimatedReveal index={index}>
            <Link href={`/thoughts/${post.slug}`} className="group block mb-6 md:mb-8">
                <article className="relative p-6 md:p-8 !bg-white dark:!bg-zinc-900/90 backdrop-blur-sm border border-black/10 dark:border-white/10 rounded-lg overflow-hidden transition-all duration-300 hover:border-accent/40 shadow-sm dark:shadow-none">
                     {/* Corner accents - visible on hover */}
                     <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                     <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-accent opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Header: Date and ID */}
                    <div className="flex items-center justify-between mb-4 md:mb-6">
                        <span className="text-accent font-mono text-xs tracking-wider uppercase font-bold">
                            LOG_{String(index + 1).padStart(3, '0')}
                        </span>
                        <div className="h-px flex-1 mx-4 bg-black/5 dark:bg-white/5 group-hover:bg-accent/20 transition-colors" />
                        <span className="text-black/60 dark:text-white/70 font-mono text-xs tracking-wider uppercase">
                            {post.published_at
                                ? new Date(post.published_at).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: '2-digit',
                                    day: '2-digit'
                                }).replace(/\//g, '.')
                                : "DRAFT"
                            }
                        </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl md:text-3xl font-bold text-black dark:text-white mb-3 group-hover:text-accent transition-colors duration-300">
                        {post.title}
                    </h2>

                    {/* Excerpt */}
                    {post.excerpt && (
                        <p className="text-black/60 dark:text-white/60 text-sm md:text-base leading-relaxed mb-6 font-light line-clamp-2">
                            {post.excerpt}
                        </p>
                    )}

                    {/* Footer: Tags and Read Action */}
                    <div className="flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/5 group-hover:border-accent/10 transition-colors">
                        <div className="flex items-center gap-2 flex-wrap">
                            {post.tags && post.tags.slice(0, 3).map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2 py-1 text-[10px] uppercase tracking-wider font-mono font-medium border border-black/10 dark:border-white/10 rounded text-black/60 dark:text-white/60 group-hover:text-black dark:group-hover:text-white transition-colors"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <span className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-black/70 dark:text-white/70 group-hover:text-accent transition-colors">
                            <span>Read_Entry</span>
                            <span className="text-lg leading-none group-hover:translate-x-1 transition-transform">→</span>
                        </span>
                    </div>
                </article>
            </Link>
        </AnimatedReveal>
    );
}
