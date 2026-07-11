import GlassNav from "@/components/ui/GlassNav";
import FooterGlow from "@/components/ui/FooterGlow";
import { AboutPageHeader } from "./AboutPageHeader";
import { FragmentsSection } from "./FragmentsSection";
import { SkillsSection } from "./SkillsSection";

// Static data - rendered on server, passed to client components
const FRAGMENTS = [
    {
        id: "origin",
        marker: "roots",
        content: "An AI & ML undergrad at St. Joseph's College of Engineering. My journey is built on a growing foundation in programming and a passion for problem-solving.",
        offsetX: "left",
        offsetY: 0,
    },
    {
        id: "approach",
        marker: "methodology",
        content: "I'm committed to developing clean, reliable code. Whether it's web dev or machine learning, I adapt quickly and build practical solutions.",
        offsetX: "right",
        offsetY: 80,
    },
    {
        id: "growth",
        marker: "evolution",
        content: "Continuous improvement is my mantra. From national-level symposium wins to Oracle certifications, I'm always expanding my technical horizon.",
        offsetX: "left",
        offsetY: 40,
    },
    {
        id: "now",
        marker: "current status",
        content: "Currently applying ML models at Coincent & Fox Trading Solutions and exploring AI workflows with the Edunet Foundation.",
        offsetX: "right",
        offsetY: 120,
    },
];

const SKILL_GROUPS = [
    {
        category: "Focus Areas",
        items: ["Web Development", "Machine Learning", "Software Engineering", "Cloud Concepts"],
    },
    {
        category: "Languages",
        items: ["TypeScript", "Java", "JavaScript", "Python", "Go", "C++", "HTML/CSS"],
    },
    {
        category: "Frameworks & Libraries",
        items: ["React.js", "Next.js", "TailwindCSS", "Node.js", "Express.js", "TensorFlow", "NumPy"],
    },
    {
        category: "Tools & Databases",
        items: ["Git", "Linux", "n8n", "MongoDB", "PostgreSQL", "SQL", "Figma"],
    },
];

/**
 * AboutPage - Server Component
 * No "use client" - static data defined on server, passed to client components
 * Only animated sections use client components
 */
export default function AboutPage() {
    return (
        <div className="relative min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-500 overflow-hidden">


            {/* Glass Header */}
            <GlassNav backHref="/" backLabel="← SYSTEM_ROOT" pageTitle="MODULE: ABOUT" />

            {/* Intro - Client component for animations */}
            <AboutPageHeader />

            {/* About fragments - Client component for animations */}
            <FragmentsSection fragments={FRAGMENTS} />

            {/* Skills - Client component for MagneticElement/DriftText */}
            <SkillsSection skillGroups={SKILL_GROUPS} />

            {/* Footer */}
            <FooterGlow />
        </div>
    );
}
