import type { Metadata } from "next";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ProjectCard } from "../../components/ProjectCard";
import { projects } from "../../data/projects";

export const metadata: Metadata = {
    title: "Scarlett Kadan | Projects",
};

export default function ProjectsPage() {
    return (
        <Container maxWidth="md">
            <Stack spacing={2.5}>
                <header>
                    <Typography variant="h1" sx={{ mb: 1.25, fontSize: { xs: 18, sm: 22 } }}>
                        🎨&nbsp;&nbsp;Projects
                    </Typography>
                    <Typography variant="gradient" component="p" sx={{ m: 0, fontSize: { xs: 24, sm: 36 } }}>
                        Here are some of the projects I&apos;ve worked on or am currently
                        working on.
                    </Typography>
                    <Divider sx={{ mt: 2.5, borderBottomWidth: 4, borderRadius: 50 }} />
                </header>
                {projects.map((project, i) => (
                    <ProjectCard key={project.href} project={project} index={i} />
                ))}
            </Stack>
        </Container>
    );
}
