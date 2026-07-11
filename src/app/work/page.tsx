import { createStaticSupabaseClient } from "@/lib/supabase/static";
import { ProjectsList } from "./ProjectsList";
import { WorkPageHeader } from "./WorkPageHeader";
import GlassNav from "@/components/ui/GlassNav";
import FooterGlow from "@/components/ui/FooterGlow";

// ISR: Revalidate every hour
export const revalidate = 3600;
export const dynamic = "force-static";

/**
 * WorkPage - Server Component
 * No "use client" - fetches data and renders on the server
 * Only minimal client components are used for animations
 */
export default async function WorkPage() {
    const supabase = createStaticSupabaseClient();

    // Fetch published projects on the server
    const { data: projects } = await supabase
        .from("projects")
        .select("*")
        .eq("is_published", true)
        .order("order_index", { ascending: true });

    // Sort by created_at if order_index is null
    const sortedProjects = (projects || []).sort((a, b) => {
        if (a.order_index !== null && b.order_index !== null) return a.order_index - b.order_index;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

    return (
        <div className="relative min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-500">
            
            {/* Glass Header - Reusing the one from before but checking if we need sticky nav? 
                Actually the design calls for consistent nav. The homepage uses GlassNav too? 
                Wait, homepage has a different nav structure usually.
                Let's keep GlassNav for now but style the page body.
            */}
            <GlassNav backHref="/" backLabel="← SYSTEM_ROOT" pageTitle="MODULE: WORK" />

            {/* Intro Section */}
            <WorkPageHeader />

            {/* Projects Section */}
            <section className="py-8 md:py-16">
                <div className="container-wide">
                    <ProjectsList projects={sortedProjects} />
                </div>
            </section>

            {/* Footer */}
            <FooterGlow />
        </div>
    );
}
