import Link from "next/link";
import { Project } from "@/lib/supabase/types";
import { AnimatedReveal } from "../thoughts/AnimatedReveal";

interface ProjectCardProps {
    project: Project;
    index: number;
}

/**
 * ProjectCard - Server Component for project cards
 * No "use client" - renders static HTML on the server
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <AnimatedReveal index={index}>
            <Link href={`/work/${project.slug}`} className="group block relative">
                {/* Hover Background Effect */}
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg -z-10" />
                
                <article className="relative p-6 md:p-8 border border-black/10 dark:border-white/10 rounded-lg group-hover:border-accent/40 transition-all duration-300 !bg-white dark:!bg-zinc-900/90 backdrop-blur-sm shadow-sm dark:shadow-none">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                        <div className="flex-1">
                            {/* Header: Year + ID */}
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-accent font-mono text-xs tracking-wider">
                                    {project.year || "2024"}
                                </span>
                                <div className="h-px flex-1 bg-accent/20" />
                                <span className="font-mono text-[10px] text-accent/50 group-hover:text-accent transition-colors">
                                    PRJ_0{index + 1}
                                </span>
                            </div>

                            {/* Title */}
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mt-2 mb-3 tracking-tight group-hover:text-accent transition-colors duration-300">
                                {project.title}
                            </h2>

                            {/* Subtitle */}
                            {project.subtitle && (
                                <p className="text-sm md:text-base opacity-70 font-mono mb-6 max-w-2xl leading-relaxed">
                                    {project.subtitle}
                                </p>
                            )}
                        </div>

                        {/* Right Side / Bottom: Skills & Action */}
                        <div className="flex flex-col justify-between items-start md:items-end gap-6">
                             {/* View indicator */}
                             <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-black/10 dark:border-white/10 group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                                <span className="text-lg leading-none group-hover:-rotate-45 transition-transform duration-300">→</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer: Tech Stack */}
                    <div className="mt-6 pt-6 border-t border-black/5 dark:border-white/5 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                             {project.skills && project.skills.length > 0 && (
                                <>
                                    {project.skills.slice(0, 4).map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-2 py-1 text-[10px] font-mono border border-black/5 dark:border-white/10 rounded group-hover:border-accent/30 transition-colors"
                                        >
                                            {skill.toUpperCase()}
                                        </span>
                                    ))}
                                    {project.skills.length > 4 && (
                                        <span className="px-2 py-1 text-[10px] font-mono opacity-50">+{project.skills.length - 4}</span>
                                    )}
                                </>
                            )}
                        </div>
                        
                        <div className="md:hidden flex items-center gap-2 text-xs font-mono text-accent">
                            <span>INITIALIZE</span>
                            <span>→</span>
                        </div>
                    </div>
                </article>
            </Link>
        </AnimatedReveal>
    );
}
