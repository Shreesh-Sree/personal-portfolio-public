"use client";

import { MagneticElement } from "@/components/motion";
import { Reveal, AsymmetricGrid, GridItem } from "@/components/layout";

// Brand icons from react-icons
import {
    SiTypescript, SiJavascript, SiPython, SiGo, SiCplusplus,
    SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiExpress,
    SiTensorflow, SiNumpy, SiGit, SiLinux, SiFigma,
    SiMongodb, SiPostgresql, SiN8N
} from "react-icons/si";
import { FaJava, FaHtml5, FaDatabase, FaCloud, FaBrain, FaCode, FaGlobe } from "react-icons/fa";

// Icon mapping for skills
const SKILL_ICONS: Record<string, React.ReactNode> = {
    "Web Development": <FaGlobe className="w-4 h-4" />,
    "Machine Learning": <FaBrain className="w-4 h-4" />,
    "Software Engineering": <FaCode className="w-4 h-4" />,
    "Cloud Concepts": <FaCloud className="w-4 h-4" />,
    "TypeScript": <SiTypescript className="w-4 h-4" />,
    "Java": <FaJava className="w-4 h-4" />,
    "JavaScript": <SiJavascript className="w-4 h-4" />,
    "Python": <SiPython className="w-4 h-4" />,
    "Go": <SiGo className="w-4 h-4" />,
    "C++": <SiCplusplus className="w-4 h-4" />,
    "HTML/CSS": <FaHtml5 className="w-4 h-4" />,
    "React.js": <SiReact className="w-4 h-4" />,
    "Next.js": <SiNextdotjs className="w-4 h-4" />,
    "TailwindCSS": <SiTailwindcss className="w-4 h-4" />,
    "Node.js": <SiNodedotjs className="w-4 h-4" />,
    "Express.js": <SiExpress className="w-4 h-4" />,
    "TensorFlow": <SiTensorflow className="w-4 h-4" />,
    "NumPy": <SiNumpy className="w-4 h-4" />,
    "Git": <SiGit className="w-4 h-4" />,
    "Linux": <SiLinux className="w-4 h-4" />,
    "n8n": <SiN8N className="w-4 h-4" />,
    "MongoDB": <SiMongodb className="w-4 h-4" />,
    "PostgreSQL": <SiPostgresql className="w-4 h-4" />,
    "SQL": <FaDatabase className="w-4 h-4" />,
    "Figma": <SiFigma className="w-4 h-4" />,
};

interface SkillGroup {
    category: string;
    items: string[];
}

interface SkillsSectionProps {
    skillGroups: SkillGroup[];
}

/**
 * SkillsSection - Client component for animated skills
 * Uses "use client" because of MagneticElement and DriftText
 */
export function SkillsSection({ skillGroups }: SkillsSectionProps) {
    return (
        <section className="relative py-24 md:py-32 border-t border-black/5 dark:border-white/5">
             {/* Decorative grid background */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            <div className="container-wide relative z-10">
                <Reveal mode="fade" className="mb-16 md:mb-24 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                         <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                        <span className="text-black dark:text-white font-mono text-xs tracking-[0.2em] uppercase font-bold">
                            System_Capabilities
                        </span>
                    </div>
                    <span className="font-mono text-[10px] text-black/70 dark:text-white/70">
                        V.2.0.4
                    </span>
                </Reveal>

                <AsymmetricGrid variant="triple" gap="lg">
                    {skillGroups.map((group, groupIndex) => (
                        <GridItem key={group.category} offset="none">
                            <Reveal mode="slide" direction="up" delay={groupIndex * 0.1}>
                                <div className={
                                    groupIndex === 1 ? "lg:mt-12" :
                                        groupIndex === 2 ? "lg:mt-24" :
                                            groupIndex === 3 ? "lg:mt-36" : ""
                                }>
                                    <h3 className="text-black dark:text-white font-bold text-lg mb-6 flex items-center gap-2">
                                        {group.category}
                                    </h3>
                                    
                                    <div className="flex flex-wrap gap-2">
                                        {group.items.map((item) => (
                                            <MagneticElement key={item} strength={0.1}>
                                                <div className="group relative">
                                                    <div className="absolute -inset-0.5 bg-accent/50 rounded blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                    <div className="relative flex items-center gap-2 px-3 py-2 border border-black/10 dark:border-white/10 !bg-white dark:!bg-zinc-900/90 backdrop-blur-sm rounded-md hover:border-accent transition-colors duration-300 shadow-sm dark:shadow-none">
                                                        <span className="text-black/80 dark:text-white/80 group-hover:text-accent transition-colors duration-300">
                                                            {SKILL_ICONS[item] || <FaCode className="w-3.5 h-3.5" />}
                                                        </span>
                                                        <span className="text-xs font-mono font-medium text-black/80 dark:text-white/80 uppercase tracking-tight group-hover:text-black dark:group-hover:text-white transition-colors">
                                                            {item}
                                                        </span>
                                                    </div>
                                                </div>
                                            </MagneticElement>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        </GridItem>
                    ))}
                </AsymmetricGrid>
            </div>
        </section>
    );
}
