import { Project } from "@/lib/supabase/types";
import { ProjectCard } from "./ProjectCard";

interface ProjectsListProps {
    projects: Project[];
}

/**
 * ProjectsList - Server Component for rendering the projects list
 * No "use client" - pure server-side rendering
 */
export function ProjectsList({ projects }: ProjectsListProps) {
    if (projects.length === 0) {
        return (
            <div className="empty-state glass-card p-8 md:p-12 max-w-lg mx-auto">
                <span className="empty-state-icon">🔥</span>
                <h3 className="text-xl md:text-2xl text-bone font-light mb-3">Projects are cooking...</h3>
                <p className="text-fog text-base md:text-lg">Something awesome is brewing. Check back soon!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-8 md:gap-12">
            {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
            ))}
        </div>
    );
}
