"use client";

import Box from "@mui/material/Box";
import CardActionArea from "@mui/material/CardActionArea";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowUpRight, C, Calendar, Chip, Java, Locked, LogoReact } from "@carbon/icons-react";
import type { CarbonIconType } from "@carbon/icons-react";
import { PAGE_DELAY_S, riseIn } from "../animations";
import type { Language, Project } from "../data/projects";
import { bodyText } from "../typography";
import { Glass } from "./Glass";
import { Tag } from "./Tag";

const languageIcons: Record<Language, CarbonIconType> = {
    React: LogoReact,
    Java: Java,
    "MIPS Assembly": Chip,
    C: C,
};

type Props = {
    project: Project;
    /** Position in the list, used to stagger the entrance animation. */
    index: number;
};

export const ProjectCard: React.FC<Props> = ({ project, index }) => {
    const [c1, c2, c3] = project.colors;
    const linked = Boolean(project.href);
    const LanguageIcon = project.language ? languageIcons[project.language] : undefined;

    const tag = project.confidential ? (
        <Tag icon={<Locked size={16} />} label="Confidential" />
    ) : LanguageIcon ? (
        <Tag icon={<LanguageIcon size={16} />} label={project.language} />
    ) : null;

    const contentSx = {
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        justifyContent: "flex-start",
        height: "100%",
        width: "100%",
        p: { xs: 3, sm: 4 },
        pt: { xs: 3.5, sm: 4.5 },
        // Project accent: a thin bar on top and a soft glow in the corner.
        "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            backgroundImage: `linear-gradient(90deg, ${c1}, ${c2}, ${c3})`,
        },
        "&::after": {
            content: '""',
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(400px 160px at 100% 0%, ${c3}33, transparent 70%)`,
        },
    } as const;

    const content = (
        <>
            <Stack
                direction="row"
                sx={{ justifyContent: "space-between", alignItems: "center", gap: 2 }}
            >
                {tag}
                <Stack
                    direction="row"
                    spacing={0.75}
                    sx={{ alignItems: "center", color: "text.secondary", fontSize: 14 }}
                >
                    <Calendar size={16} aria-hidden="true" />
                    <Typography component="span" sx={{ fontSize: "inherit" }}>
                        {project.date}
                    </Typography>
                </Stack>
            </Stack>

            <Stack
                direction="row"
                sx={{ mt: 2.5, mb: 1, justifyContent: "space-between", alignItems: "flex-start", gap: 2 }}
            >
                <Typography
                    variant="h3"
                    component="h2"
                    sx={{ fontSize: { xs: 20, sm: 24 }, fontWeight: 700, lineHeight: 1.3 }}
                >
                    {project.title}
                </Typography>
                {linked && (
                    <Box
                        className="arrow"
                        aria-hidden="true"
                        sx={{
                            display: "flex",
                            flexShrink: 0,
                            mt: 0.5,
                            color: "text.secondary",
                            transition: "transform 0.25s ease, color 0.25s ease",
                        }}
                    >
                        <ArrowUpRight size={20} />
                    </Box>
                )}
            </Stack>

            <Typography sx={{ ...bodyText, fontSize: { xs: 15, sm: 17 } }}>
                {project.description}
            </Typography>
        </>
    );

    return (
        <Glass
            elevation={0}
            sx={{
                display: "flex",
                opacity: 0,
                animation: `${riseIn} 0.5s ${PAGE_DELAY_S + 0.1 + index * 0.06}s ease-out both`,
                transition: "transform 0.25s ease, border-color 0.25s ease",
                // Only clickable cards react to hover.
                ...(linked && {
                    "&:hover": {
                        transform: "translateY(-4px)",
                        borderColor: "rgba(190, 140, 255, 0.4)",
                    },
                    "&:hover .arrow": { transform: "translate(3px, -3px)", color: "text.primary" },
                }),
            }}
        >
            {linked ? (
                <CardActionArea href={project.href!} target="_blank" rel="noreferrer" sx={contentSx}>
                    {content}
                </CardActionArea>
            ) : (
                <Box sx={contentSx}>{content}</Box>
            )}
        </Glass>
    );
};
