"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { keyframes } from "@mui/material/styles";
import { ArrowUpRight, C, Calendar, Chip, Java, Locked, LogoReact } from "@carbon/icons-react";
import type { CarbonIconType } from "@carbon/icons-react";
import { PAGE_DELAY_S, riseIn } from "../animations";
import type { Language, Project } from "../data/projects";
import { Tag } from "./Tag";

const languageIcons: Record<Language, CarbonIconType> = {
    React: LogoReact,
    Java: Java,
    "MIPS Assembly": Chip,
    C: C,
};

/**
 * Slow drift of the card gradient. It slides a wide layer with transform
 * instead of animating background-position, so the browser never repaints the
 * card. Repainting made cards pop in on mobile after being scrolled off screen.
 */
const gradientFlow = keyframes`
    0%, 100% { transform: translate3d(0, 0, 0); }
    50% { transform: translate3d(-66.6667%, 0, 0); }
`;

/** Film-grain texture generated with an SVG filter, so no image files are needed. */
const NOISE =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Tag variant that reads on top of a colorful background. */
const onColorTag = {
    color: "white",
    bgcolor: "rgba(255, 255, 255, 0.16)",
    border: "1px solid rgba(255, 255, 255, 0.28)",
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
    const delay = PAGE_DELAY_S + 0.1 + index * 0.06;

    const tag = project.confidential ? (
        <Tag icon={<Locked size={16} />} label="Confidential" sx={onColorTag} />
    ) : LanguageIcon ? (
        <Tag icon={<LanguageIcon size={16} />} label={project.language} sx={onColorTag} />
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
        // Keep text crisp against the moving colors.
        textShadow: "0 1px 8px rgb(0 0 0 / 35%)",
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
                    sx={{ alignItems: "center", color: "rgba(255, 255, 255, 0.85)", fontSize: 14 }}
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
                            color: "rgba(255, 255, 255, 0.8)",
                            transition: "transform 0.25s ease, color 0.25s ease",
                        }}
                    >
                        <ArrowUpRight size={20} />
                    </Box>
                )}
            </Stack>

            <Typography
                sx={{
                    fontSize: { xs: 15, sm: 17 },
                    lineHeight: 1.7,
                    color: "rgba(255, 255, 255, 0.92)",
                }}
            >
                {project.description}
            </Typography>
        </>
    );

    return (
        <Card
            elevation={0}
            sx={{
                position: "relative",
                display: "flex",
                borderRadius: "22px",
                color: "white",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                boxShadow: "0 10px 28px rgba(0, 0, 0, 0.45)",
                backgroundColor: c1,
                overflow: "hidden",
                isolation: "isolate",
                opacity: 0,
                animation: `${riseIn} 0.5s ${delay}s ease-out both`,
                transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
                // Grain texture.
                "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    backgroundImage: NOISE,
                    opacity: 0.35,
                    mixBlendMode: "overlay",
                },
                // Only clickable cards react to hover.
                ...(linked && {
                    "&:hover": {
                        transform: "translateY(-4px)",
                        borderColor: "rgba(255, 255, 255, 0.35)",
                        boxShadow: "0 16px 36px rgba(0, 0, 0, 0.55)",
                    },
                    "&:hover .arrow": { transform: "translate(3px, -3px)", color: "white" },
                }),
            }}
        >
            {/* Animated project gradient, 3x the card width so it can slide. The first
                color repeats so the loop is seamless. The darkening gradient on top is
                vertical, so sliding it sideways doesn't change how it looks. */}
            <Box
                aria-hidden="true"
                sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "300%",
                    height: "100%",
                    pointerEvents: "none",
                    backgroundImage: `linear-gradient(180deg, rgba(10, 0, 20, 0.15) 0%, rgba(10, 0, 20, 0.45) 100%), linear-gradient(120deg, ${c1}, ${c2}, ${c3}, ${c1})`,
                    willChange: "transform",
                    animation: `${gradientFlow} 18s ${delay}s ease-in-out infinite`,
                }}
            />
            {linked ? (
                <CardActionArea href={project.href!} target="_blank" rel="noreferrer" sx={contentSx}>
                    {content}
                </CardActionArea>
            ) : (
                <Box sx={contentSx}>{content}</Box>
            )}
        </Card>
    );
};
