import { createStaticSupabaseClient } from "@/lib/supabase/static";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeHighlight from "rehype-highlight";
import { MDXComponents } from "@/components/mdx/MDXComponents";
import { ProjectDetailContent } from "./ProjectDetailContent";
import { SyntaxHighlightTheme } from "@/components/mdx/SyntaxHighlightTheme";
import GlassNav from "@/components/ui/GlassNav";

// ISR: Revalidate every hour
export const revalidate = 3600;
export const dynamic = "force-static";

// Pre-generate all published project pages at build time
export async function generateStaticParams() {
    const supabase = createStaticSupabaseClient();
    const { data: projects } = await supabase
        .from("projects")
        .select("slug")
        .eq("is_published", true);

    return (projects || []).map((project) => ({
        slug: project.slug,
    }));
}

interface PageProps {
    params: Promise<{ slug: string }>;
}

/**
 * ProjectDetailPage - Server Component
 * No "use client" - renders page layout and MDX on server
 * Only ProjectDetailContent is a client component for animations
 */
export default async function ProjectDetailPage(props: PageProps) {
    const params = await props.params;
    const { slug } = params;

    const supabase = createStaticSupabaseClient();

    const { data: project, error } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .single();

    if (error || !project) {
        notFound();
    }

    // Render MDX on the server
    const mdxContent = (
        <MDXRemote
            source={project.content || project.description || ""}
            components={MDXComponents}
            options={{
                mdxOptions: {
                    rehypePlugins: [rehypeHighlight],
                },
            }}
        />
    );

    return (
        <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white pt-24 md:pt-32 pb-48 relative overflow-hidden transition-colors duration-500">
            <SyntaxHighlightTheme />

            {/* Glass Header - rendered on server */}
            <GlassNav backHref="/work" backLabel="← WORK_INDEX" pageTitle={project.year || "2024"} />

            {/* Project Content - client component for animations */}
            <ProjectDetailContent project={project} content={mdxContent} />
        </div>
    );
}
