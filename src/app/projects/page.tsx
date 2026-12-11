import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { ProjectCard } from "../../components/ProjectCard";
import { ProjectsHeader } from "../../components/ProjectsHeader";
import { projects } from "../../data/projects";
import { baseOpenGraph, baseTwitter } from "../../site";

const description =
    "Projects by Scarlett Kadan, from a C compiler and MIPS assembly to React web apps and work with Belden.";

export const metadata: Metadata = {
    title: "Projects",
    description,
    alternates: { canonical: "/projects" },
    openGraph: { ...baseOpenGraph, url: "/projects", title: "Projects | Scarlett Kadan", description },
    twitter: { ...baseTwitter, title: "Projects | Scarlett Kadan", description },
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
