import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { ProjectCard } from "../../components/ProjectCard";
import { ProjectsHeader } from "../../components/ProjectsHeader";
import { projects } from "../../data/projects";

export const metadata: Metadata = {
    title: "Scarlett Kadan | Projects",
};

export default function ProjectsPage() {
    return (
        <Container maxWidth="lg">
            <Stack spacing={{ xs: 3, md: 4 }}>
                <ProjectsHeader />
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                        gap: { xs: 3, md: 4 },
                    }}
                >
                    {projects.map((project, i) => (
                        <ProjectCard key={project.title} project={project} index={i} />
                    ))}
                </Box>
            </Stack>
        </Container>
    );
}
