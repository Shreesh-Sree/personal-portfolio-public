import { MetadataRoute } from "next";
import { createStaticSupabaseClient } from "@/lib/supabase/static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const supabase = createStaticSupabaseClient();
    const baseUrl = "https://shreesh.algoqx.tech";

    // Fetch projects
    const { data: projects } = await supabase
        .from("projects")
        .select("slug, updated_at")
        .eq("is_published", true);

    // Fetch posts
    const { data: posts } = await supabase
        .from("posts")
        .select("slug, updated_at")
        .eq("is_published", true);

    const projectUrls = (projects || []).map((project) => ({
        url: `${baseUrl}/work/${project.slug}`,
        lastModified: new Date(project.updated_at),
        changeFrequency: "weekly" as const,
        priority: 0.8,
    }));

    const postUrls = (posts || []).map((post) => ({
        url: `${baseUrl}/thoughts/${post.slug}`,
        lastModified: new Date(post.updated_at),
        changeFrequency: "weekly" as const,
        priority: 0.8,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${baseUrl}/work`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/thoughts`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        ...projectUrls,
        ...postUrls,
    ];
}
