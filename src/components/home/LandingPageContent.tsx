"use client";
import { useRef, useState } from "react";
// actually keeping react imports, just removing useEffect if no longer needed?
// Wait, I am removing all useEffect? No.
// Let's just remove unused imports first.
import Link from "next/link";
// Dynamic imports for heavy motion components
import dynamic from "next/dynamic";

const GravityContainer = dynamic(() => import("@/components/motion").then(mod => mod.GravityContainer));
const MagneticButton = dynamic(() => import("@/components/motion/MagneticButton").then(mod => mod.MagneticButton));
const Reveal = dynamic(() => import("@/components/layout").then(mod => mod.Reveal));

import {
  ArrowUpRight,
  Terminal,
  Phone,
  FileCode,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { Post } from "@/lib/supabase/types";
import LazyLoader from "@/components/utils/LazyLoader";
import { NetworkStatus } from "@/components/ui/NetworkStatus";
import FooterGlow from "@/components/ui/FooterGlow";
import { formatDate } from "@/lib/utils/date";

// Lazy-load heavy components that aren't needed for initial render
const ContactForm = dynamic(
  () =>
    import("@/components/ui/ContactForm").then((mod) => ({
      default: mod.ContactForm,
    })),
  { loading: () => <div className="h-64 animate-pulse bg-ash/10 rounded-xl" /> }
);

const CallbackModal = dynamic(
  () =>
    import("@/components/ui/CallbackModal").then((mod) => ({
      default: mod.CallbackModal,
    })),
  { ssr: false }
);

// Blog notification popup - client only
const BlogNotificationPopup = dynamic(
  () =>
    import("@/components/ui/BlogNotificationPopup").then((mod) => ({
      default: mod.BlogNotificationPopup,
    })),
  { ssr: false }
);

const PROJECT_HINTS = [
  { title: "SYSTEMS", description: "SCALABLE ARCHITECTURE", id: "SYS_01" },
  { title: "INTERFACES", description: "HAPTIC FEEDBACK", id: "INT_02" },
  { title: "ALGORITHMS", description: "OPTIMIZED LOGIC", id: "ALG_03" },
];

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
}

interface LandingPageContentProps {
  socialLinks?: SocialLinks;
  latestPosts?: Post[];
}

export default function LandingPageContent({
  socialLinks,
  latestPosts = [],
}: LandingPageContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [showCallbackModal, setShowCallbackModal] = useState(false);

  // Default links if not provided
  const links = {
    email: socialLinks?.email || "mailto:shreesh.exe22@gmail.com",
    github: socialLinks?.github || "https://github.com/Shreesh-Sree",
    linkedin:
      socialLinks?.linkedin || "https://www.linkedin.com/in/sreesanth-sree",
    instagram:
      socialLinks?.instagram || "https://www.instagram.com/shreesh.java/",
  };

  return (
    <div ref={containerRef} className="relative overflow-x-hidden pt-12">
      {/* Section 2: ABOUT */}
      <section
        id="about"
        className="relative min-h-[80vh] py-16 lg:py-24 pb-32 bg-white dark:bg-black text-black dark:text-white transition-colors duration-500"
      >
        <div className="container-wide relative z-10">
          {/* Section Header */}
          <Reveal mode="fade" className="mb-12 px-4 lg:px-0">
            <div className="flex items-center gap-4 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <Terminal className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
                Root_Access
              </h3>
            </div>
            <p className="font-mono text-xs text-black/50 dark:text-white/50 uppercase tracking-widest">
              {"//"} IDENTITY_MANIFEST
            </p>
          </Reveal>

          <GravityContainer resistance="light">
            <Reveal mode="slide" direction="up" delay={0.1}>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-4xl mb-16 tracking-tight text-left px-4 lg:px-0 text-black dark:text-white">
                BUILDING SYSTEMS THAT{" "}
                <span className="text-accent font-bold brightness-125">
                  DEFY GRAVITY.
                </span>
              </h2>
            </Reveal>
          </GravityContainer>

          {/* About content fragments */}
          <div className="px-4 lg:px-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-black/10 dark:border-white/10">
              {/* Philosophy */}
              <Reveal mode="slide" direction="up" delay={0} className="h-full">
                <div className="group h-full p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-500 relative">
                  <div className="absolute top-0 left-0 w-1 h-1 bg-black dark:bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-xs font-mono font-bold tracking-widest text-accent mb-6 block">
                    01 {"//"} PHILOSOPHY
                  </span>
                  <h3 className="text-xl font-bold mb-4 text-black dark:text-white group-hover:text-accent transition-colors">
                    ARCHITECTURAL PRECISION
                  </h3>
                  <p className="font-mono text-sm leading-relaxed text-black/70 dark:text-white/70">
                    Coding isn&apos;t just syntax; it&apos;s architecture. I
                    construct digital environments that prioritize performance,
                    scalability, and user sovereignty.
                  </p>
                </div>
              </Reveal>

              {/* Execution */}
              <Reveal
                mode="slide"
                direction="up"
                delay={0.1}
                className="h-full"
              >
                <div className="group h-full p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-500 relative">
                  <div className="absolute top-0 left-0 w-1 h-1 bg-black dark:bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-xs font-mono font-bold tracking-widest text-accent mb-6 block">
                    02 {"//"} EXECUTION
                  </span>
                  <h3 className="text-xl font-bold mb-4 text-black dark:text-white group-hover:text-accent transition-colors">
                    ZERO_BLOAT PROTOCOL
                  </h3>
                  <p className="font-mono text-sm leading-relaxed text-black/70 dark:text-white/70">
                    Precision engineering. Every component is audited for
                    purpose. Bloat is the enemy. Efficiency is the only metric
                    that matters.
                  </p>
                </div>
              </Reveal>

              {/* Vision */}
              <Reveal
                mode="slide"
                direction="up"
                delay={0.2}
                className="h-full"
              >
                <div className="group h-full p-8 lg:p-10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-500 relative">
                  <div className="absolute top-0 left-0 w-1 h-1 bg-black dark:bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-xs font-mono font-bold tracking-widest text-accent mb-6 block">
                    03 {"//"} VISION
                  </span>
                  <h3 className="text-xl font-bold mb-4 text-black dark:text-white group-hover:text-accent transition-colors">
                    FUTURE_READY
                  </h3>
                  <p className="font-mono text-sm leading-relaxed text-black/70 dark:text-white/70">
                    Leveraging next-gen frameworks to build applications that
                    feel like they belong in 2030. Tomorrow&apos;s internet,
                    built today.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-16 lg:mt-24 flex flex-col sm:flex-row justify-start gap-6 px-4 lg:px-0">
            <MagneticButton>
              <Link
                href="/about"
                className="group relative block px-8 py-4 bg-zinc-100 dark:bg-zinc-100 text-black dark:text-black hover:bg-zinc-200 dark:hover:bg-white font-bold uppercase tracking-widest text-xs transition-all overflow-hidden border border-zinc-200 dark:border-transparent"
              >
                <span className="relative z-10 flex items-center gap-2">
                  [ ACCESS_FULL_PROFILE ]
                  <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </Link>
            </MagneticButton>

            <MagneticButton strength={40}>
              <a
                href="/Resume_Sreesanth_R.pdf"
                download
                className="group relative block px-8 py-4 border border-black/10 dark:border-white/10 text-black dark:text-white font-bold uppercase tracking-widest text-xs hover:border-accent hover:text-accent transition-all bg-transparent"
              >
                <span className="flex items-center gap-2">
                  [ DOWNLOAD_ASSET_LOG ]
                  <span className="text-accent opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    ↓
                  </span>
                </span>
              </a>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Section 3: PROJECT HINTS - Redesigned */}
      <section className="relative py-16 md:py-24 bg-white dark:bg-black text-black dark:text-white transition-colors duration-500">
        <div className="container-wide relative z-10">
          {/* Section Header */}
          <Reveal mode="fade" className="mb-12">
            <div className="flex items-center gap-4 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <FileCode className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
                Deployed_Modules
              </h3>
            </div>
            <p className="font-mono text-xs text-black/50 dark:text-white/50 uppercase tracking-widest">
              {"//"} ACTIVE_PROJECTS
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-black/10 dark:border-white/10">
            {PROJECT_HINTS.map((project, i) => (
              <ProjectHint
                key={project.title}
                index={i}
                title={project.title}
                description={project.description}
                id={project.id}
              />
            ))}
          </div>

          <div className="mt-16 flex flex-col sm:flex-row justify-end">
            <Link
              href="/work"
              className="group relative px-8 py-4 bg-zinc-100 dark:bg-white text-black dark:text-black font-bold uppercase tracking-widest text-xs hover:bg-zinc-200 dark:hover:bg-zinc-200 transition-all overflow-hidden w-full sm:w-auto text-center border border-zinc-200 dark:border-transparent"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                INITIALIZE_WORK_MODULE
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3.5: LATEST THOUGHTS - Redesigned */}
      {latestPosts.length > 0 && (
          <section className="relative py-20 md:py-32 bg-white dark:bg-black text-black dark:text-white transition-colors duration-500 overflow-hidden">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,90,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,90,0,0.3) 1px, transparent 1px)",
                  backgroundSize: "50px 50px",
                }}
              />
            </div>

            <div className="container-wide relative z-10">
              {/* Section Header */}
              <Reveal mode="fade" className="mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <Terminal className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
                    System_Logs
                  </h3>
                </div>
                <p className="font-mono text-xs text-black/50 dark:text-white/50 uppercase tracking-widest">
                  {"//"} LATEST_TRANSMISSIONS
                </p>
              </Reveal>

              {/* Blog Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {latestPosts.map((post, index) => (
                  <Reveal
                    key={post.slug}
                    mode="fade"
                    delay={index * 0.1}
                    className="w-full h-full"
                  >
                    <Link
                      href={`/thoughts/${post.slug}`}
                      className="group block h-full"
                    >
                      <div className="relative h-full p-6 md:p-8 bg-white dark:bg-white/[0.02] border border-black/10 dark:border-white/10 hover:border-accent/50 transition-all duration-500 overflow-hidden shadow-sm dark:shadow-none">
                        {/* Hover gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Corner accents */}
                        <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-accent/0 group-hover:border-accent/50 transition-colors duration-300" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-accent/0 group-hover:border-accent/50 transition-colors duration-300" />

                        {/* Content */}
                        <div className="relative z-10">
                          {/* Meta info */}
                          <div className="flex items-center gap-3 mb-4">
                            <span
                              suppressHydrationWarning
                              className="font-mono text-[10px] text-accent uppercase tracking-widest"
                            >
                              LOG_{String(index + 1).padStart(2, "0")}
                            </span>
                            <div className="w-px h-3 bg-accent/30" />
                            <span
                              suppressHydrationWarning
                              className="font-mono text-[10px] text-black/70 dark:text-white/70"
                            >
                              {formatDate(post.published_at)}
                            </span>
                          </div>

                          {/* Title */}
                          <h4 className="text-lg md:text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300 line-clamp-2 break-words text-wrap">
                            {post.title}
                          </h4>

                          {/* Excerpt if available */}
                          {post.excerpt && (
                            <p className="text-sm text-black/60 dark:text-white/60 line-clamp-2 mb-4 break-words text-wrap">
                              {post.excerpt}
                            </p>
                          )}

                          {/* Read indicator */}
                          <div className="flex items-center gap-2 font-mono text-[10px] text-accent/50 group-hover:text-accent transition-colors uppercase tracking-widest">
                            <span>ACCESS_LOG</span>
                            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>

              {/* View All Link */}
              <Reveal mode="fade" delay={0.3}>
                <div className="mt-12 flex justify-center">
                  <Link
                    href="/thoughts"
                    className="group relative inline-flex items-center gap-3 px-8 py-4 border border-accent/30 hover:border-accent hover:bg-accent/5 transition-all duration-300"
                  >
                    <span className="font-mono text-xs uppercase tracking-widest text-accent/70 group-hover:text-accent transition-colors">
                      VIEW_ALL_LOGS
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />

                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-accent/0 group-hover:border-accent transition-colors" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-accent/0 group-hover:border-accent transition-colors" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>
      )}

      {/* Section 4: CONTACT - Redesigned */}
      <LazyLoader placeholder={<div className="min-h-[50vh] bg-ink" />}>
        <section
          id="contact"
          className="relative py-16 md:py-20 bg-white dark:bg-black text-black dark:text-white transition-colors duration-500 overflow-hidden"
        >
          {/* Background subtle pattern */}
          <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.02]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          <div className="container-wide relative z-10">
            {/* Section Header */}
            <Reveal mode="fade" className="mb-8">
              <div className="flex items-center gap-4 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <Terminal className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
                  Establish_Link
                </h3>
                <div className="flex-grow h-px bg-gradient-to-r from-accent/30 to-transparent" />
              </div>
              <p className="font-mono text-xs text-black/50 dark:text-white/50 uppercase tracking-widest">
                {"//"} SECURE_TRANSMISSION_READY
              </p>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Form Area */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="relative p-6 md:p-10 bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10">
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-accent/50" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-accent/50" />

                  <ContactForm />
                </div>

                {/* Terminal Quote */}
                <div className="mt-8 p-6 border-l-2 border-accent/30 font-mono space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-accent text-lg">{">"}</span>
                    <span className="text-sm md:text-base italic text-black/60 dark:text-white/60 leading-relaxed">
                      &quot;Great code is not written, it&apos;s
                      rewritten.&quot;
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent text-lg">{">"}</span>
                    <span className="text-sm md:text-base text-black/60 dark:text-white/60 leading-relaxed">
                      Every pixel has purpose. Every function has meaning.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent text-lg">{">"}</span>
                    <span className="text-sm md:text-base text-black/60 dark:text-white/60 leading-relaxed">
                      Building systems that scale, one commit at a time.
                    </span>
                  </div>
                  <div className="flex items-center gap-3 pt-4 text-xs uppercase tracking-widest">
                    <span className="w-8 h-px bg-accent/50" />
                    <span className="text-accent">SHREESH_SIGNING_OFF</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Info Area */}
              <div className="lg:col-span-5">
                <div className="h-full flex flex-col">
                  {/* Network Status */}
                  <div className="mb-8 hidden lg:block">
                    <NetworkStatus />
                  </div>

                  {/* Quick Links */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex items-center gap-1.5">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <h4 className="text-[10px] font-mono text-accent uppercase tracking-widest font-bold">
                          DIRECT_CHANNELS
                        </h4>
                      </div>
                      <div className="h-px flex-grow bg-gradient-to-r from-accent/20 to-transparent" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { icon: Mail, label: "EMAIL", href: links.email },
                        { icon: Github, label: "GITHUB", href: links.github },
                        {
                          icon: Linkedin,
                          label: "LINKEDIN",
                          href: links.linkedin,
                        },
                        {
                          icon: Instagram,
                          label: "INSTAGRAM",
                          href: links.instagram,
                        },
                      ].map((item, i) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative p-5 bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 hover:border-accent/50 transition-all duration-300"
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                          <div className="relative z-10 flex items-center gap-3">
                            <item.icon className="w-5 h-5 text-black/50 dark:text-white/50 group-hover:text-accent transition-colors" />
                            <div>
                              <span className="text-[10px] font-mono text-accent/50 block">
                                LINK_0{i + 1}
                              </span>
                              <span className="text-xs font-bold tracking-wider group-hover:text-accent transition-colors">
                                {item.label}
                              </span>
                            </div>
                          </div>

                          {/* Corner accents */}
                          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-accent/0 group-hover:border-accent/50 transition-colors" />
                          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-accent/0 group-hover:border-accent/50 transition-colors" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Voice Link CTA */}
                  <div className="mt-8">
                    <div className="mb-4 font-mono text-[11px] text-black/50 dark:text-white/50 leading-relaxed">
                      <span className="text-accent mr-2">{">"}</span>
                      System ready for voice transmission
                      <br />
                      <span className="text-accent mr-2">{">"}</span>
                      Priority access available
                    </div>

                    <button
                      onClick={() => setShowCallbackModal(true)}
                      className="group w-full relative py-5 bg-accent hover:bg-accent/90 text-white transition-all overflow-hidden"
                    >
                      {/* Scan effect */}
                      <div className="absolute inset-x-0 h-[1px] bg-white/30 top-0 animate-[scan_2s_ease-in-out_infinite]" />

                      <div className="relative z-10 flex items-center justify-center gap-3">
                        <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                        <span className="font-bold uppercase tracking-widest text-xs">
                          REQUEST_VOICE_LINK
                        </span>
                      </div>

                      {/* Hover glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Transmission Status Bar */}
            <div className="mt-12 pt-8 border-t border-black/10 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] text-black/70 dark:text-white/70 uppercase tracking-widest">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span>CHANNEL_ACTIVE</span>
                  </div>
                  <span className="hidden sm:inline">PROTOCOL: HTTPS/2</span>
                  <span className="hidden md:inline">ENCRYPTION: AES-256</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>RESPONSE_TIME: &lt;24H</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </LazyLoader>

      {/* Callback Modal */}
      <CallbackModal
        isOpen={showCallbackModal}
        onClose={() => setShowCallbackModal(false)}
      />

      {/* Footer */}
      <FooterGlow />

      {/* Blog Notification Popup - shows for latest post */}
      <BlogNotificationPopup latestPost={latestPosts[0] || null} />
    </div>
  );
}

// Futuristic Project Hint - Holographic Hover with Neon Effects
function ProjectHint({
  index,
  title,
  description,
  id,
}: {
  index: number;
  title: string;
  description: string;
  id: string;
}) {
  return (
    <Reveal mode="slide" direction="up" delay={index * 0.1} className="h-full">
      <Link href="/work" className="group block h-full">
        <div className="h-full p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-500 relative flex flex-col justify-between bg-white dark:bg-transparent shadow-sm dark:shadow-none">
          <div className="absolute top-0 left-0 w-1 h-1 bg-black dark:bg-white opacity-0 group-hover:opacity-100 transition-opacity" />

          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-accent mb-6 block group-hover:text-accent transition-colors">
              {id}
            </span>
            <h3 className="text-xl font-bold mb-2 text-black dark:text-white group-hover:text-accent transition-colors tracking-tight">
              {title}
            </h3>
          </div>

          <div className="mt-8 flex items-end justify-between">
            <p className="font-mono text-xs uppercase tracking-wider text-black/50 dark:text-white/50 group-hover:text-black dark:group-hover:text-white transition-colors">
              {description}
            </p>
            <ArrowUpRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
