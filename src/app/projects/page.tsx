import type { Metadata } from "next";
import { ProjectCard } from "../../components/ProjectCard";
import { projects } from "../../data/projects";
import styles from "./projects.module.css";

export const metadata: Metadata = {
    title: "Scarlett Kadan | Projects",
};

export default function ProjectsPage() {
    return (
        <div className={styles.projects}>
            <header className={styles.header}>
                <h1 className={styles.title}>🎨&nbsp;&nbsp;Projects</h1>
                <p className={styles.subtitle}>
                    Here are some of the projects I&apos;ve worked on or am
                    currently working on.
                </p>
                <div className={styles.divider} />
            </header>
            <div className={styles.list}>
                {projects.map((project, i) => (
                    <ProjectCard key={project.href} project={project} index={i} />
                ))}
            </div>
        </div>
    );
}
