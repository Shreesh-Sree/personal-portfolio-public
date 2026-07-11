import { createStaticSupabaseClient } from "@/lib/supabase/static";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import { MDXComponents } from "@/components/mdx/MDXComponents";
import { PostDetailContent } from "./PostDetailContent";
import GlassNav from "@/components/ui/GlassNav";

// ISR: Revalidate every hour
export const revalidate = 3600;
export const dynamic = "force-static";

// Pre-generate all published post pages at build time
export async function generateStaticParams() {
    const supabase = createStaticSupabaseClient();
    const { data: posts } = await supabase
        .from("posts")
        .select("slug")
        .eq("is_published", true);

    return (posts || []).map((post) => ({
        slug: post.slug,
    }));
}

interface PageProps {
    params: Promise<{ slug: string }>;
}

/**
 * PostDetailPage - Server Component
 * No "use client" - renders page layout and MDX on server
 * Only PostDetailContent is a client component for animations
 */
export default async function PostDetailPage(props: PageProps) {
    const params = await props.params;
    const { slug } = params;

    const supabase = createStaticSupabaseClient();

    const { data: post, error } = await supabase
        .from("posts")
        .select("*")
        .eq("slug", slug)
        .single();

    if (error || !post) {
        notFound();
    }

    // Render MDX on the server
    const mdxContent = (
        <MDXRemote
            source={post.content}
            components={MDXComponents}
            options={{
                mdxOptions: {
                    rehypePlugins: [rehypeHighlight, rehypeSlug],
                },
            }}
        />
    );

    return (
        <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pt-24 md:pt-32 pb-48 relative overflow-hidden transition-colors duration-500">



            {/* Glass Header - rendered on server, hydrated for animations */}
            <GlassNav 
                backHref="/thoughts" 
                backLabel="← SYSTEM_LOGS" 
                pageTitle="LOG_ENTRY" 
                className="lg:pr-[452px]" // 420px sidebar + 32px padding
            />

            {/* Post Content - client component for animations */}
            <PostDetailContent post={post} content={mdxContent} />
        </div>
    );
}
