import { createStaticSupabaseClient } from "@/lib/supabase/static";
import { BlogPostsList } from "./BlogPostsList";
import { PageHeader } from "./PageHeader";
import GlassNav from "@/components/ui/GlassNav";
import FooterGlow from "@/components/ui/FooterGlow";

// ISR: Revalidate every hour (3600 seconds)
export const revalidate = 3600;
export const dynamic = "force-static";

/**
 * ThoughtsPage - Server Component
 * No "use client" - fetches data and renders on the server
 * Only minimal client components are used for animations
 */
export default async function ThoughtsPage() {
    const supabase = createStaticSupabaseClient();

    // Fetch published posts on the server
    const { data: posts } = await supabase
        .from("posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });

    return (
        <div className="relative min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-500 overflow-hidden">


            {/* Glass Header - client component for animations */}
            <GlassNav backHref="/" backLabel="← SYSTEM_ROOT" pageTitle="MODULE: THOUGHTS" />

            {/* Intro Section - Server Component */}
            <PageHeader />

            {/* Posts Section - Server Component */}
            <section className="py-12 md:py-24 relative z-10">
                <div className="container-wide">
                    <BlogPostsList posts={posts || []} />
                </div>
            </section>

            {/* Footer */}
            <FooterGlow />
        </div>
    );
}
