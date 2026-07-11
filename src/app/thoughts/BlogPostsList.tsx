import { Post } from "@/lib/supabase/types";
import { PostCard } from "./PostCard";

interface BlogPostsListProps {
    posts: Post[];
}

/**
 * BlogPostsList - Server Component for rendering the posts list
 * No "use client" - pure server-side rendering
 */
export function BlogPostsList({ posts }: BlogPostsListProps) {
    if (posts.length === 0) {
        return (
            <div className="p-8 md:p-12 max-w-lg mx-auto text-center border border-black/10 dark:border-white/10 rounded-lg bg-white/5 dark:bg-black/5 backdrop-blur-sm">
                <span className="text-4xl mb-4 block">☕</span>
                <h3 className="text-xl md:text-2xl font-bold text-black dark:text-white mb-2">System_Standby</h3>
                <p className="text-black/60 dark:text-white/60 font-mono text-sm uppercase tracking-wide">Writing buffer is empty.</p>
            </div>
        );
    }

    return (
        <div className="space-y-0">
            {posts.map((post, index) => (
                <PostCard key={post.slug} post={post} index={index} />
            ))}
        </div>
    );
}
