import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "../data/projects";
import styles from "./ProjectCard.module.css";

type Props = {
    project: Project;
    /** Position in the list, used to stagger the entrance animation. */
    index: number;
};

export const ProjectCard: React.FC<Props> = ({ project, index }) => {
    const [c1, c2, c3] = project.colors;
    const style = {
        "--c1": c1,
        "--c2": c2,
        "--c3": c3,
        "--noise": `url("${project.noise.src}")`,
        "--delay": `${0.1 + index * 0.05}s`,
    } as CSSProperties;

    return (
        <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className={styles.card}
            style={style}
        >
            <div className={styles.header}>
                <span className={styles.language}>
                    <Image
                        src={project.icon}
                        alt=""
                        className={styles.icon}
                        width={25}
                        height={25}
                    />
                    {project.language}
                </span>
                <span>{project.date}</span>
            </div>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>
        </a>
    );
};
