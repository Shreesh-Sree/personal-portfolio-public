import { createStaticSupabaseClient } from "@/lib/supabase/static";
import dynamic from "next/dynamic";
import { SocialLinks } from "@/components/home/LandingPageContent";
import { Post } from "@/lib/supabase/types";

// Lazy load HeroSection for better initial paint
const HeroSection = dynamic(() => import("@/components/home/HeroSection"), {
  ssr: true, 
});

// Lazy load content below fold to reduce initial bundle size
const LandingPageContent = dynamic(() => import("@/components/home/LandingPageContent"), {
  ssr: true,
  loading: () => <div className="min-h-screen bg-transparent" />, // Skeleton
});

// ISR: Revalidate every hour
export const revalidate = 3600;

export default async function LandingPage() {
  const supabase = createStaticSupabaseClient();
  let socialLinks: SocialLinks | undefined = undefined;
  let latestPosts: Post[] = [];

  try {
    // Parallel fetch for mobile performance
    const [metaDataResult, postsDataResult] = await Promise.all([
      supabase.from("site_metadata").select("value").eq("key", "social_links").single(),
      supabase.from("posts").select("*").eq("is_published", true).order("published_at", { ascending: false }).limit(3)
    ]);

    const { data: metaData } = metaDataResult;
    const { data: postsData } = postsDataResult;

    if (metaData && metaData.value) {
      socialLinks = metaData.value as unknown as SocialLinks;
    }

    if (postsData && postsData.length > 0) {
      latestPosts = postsData;
    }
  } catch (error) {
    console.error("Failed to fetch data:", error);
  }

  return (
    <>
      <HeroSection />
      <div className="relative z-10">
        <LandingPageContent socialLinks={socialLinks} latestPosts={latestPosts} />
      </div>
    </>
  );
}
