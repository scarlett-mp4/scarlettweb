"use client";

import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { keyframes } from "@mui/material/styles";
import { PAGE_DELAY_S, riseIn } from "../animations";
import type { Project } from "../data/projects";

const gradientFlow = keyframes`
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
`;

type Props = {
    project: Project;
    /** Position in the list, used to stagger the entrance animation. */
    index: number;
};

export const ProjectCard: React.FC<Props> = ({ project, index }) => {
    const [c1, c2, c3] = project.colors;
    const delay = PAGE_DELAY_S + 0.1 + index * 0.05;

    return (
        <Card
            elevation={0}
            sx={{
                position: "relative",
                width: "100%",
                border: "1px solid rgb(255 255 255 / 35%)",
                backgroundImage: `linear-gradient(270deg, ${c1}, ${c2}, ${c3})`,
                backgroundSize: "400% 400%",
                boxShadow: "10px 10px 5px 0 rgb(0 0 0 / 75%)",
                color: "white",
                opacity: 0,
                animation: `${riseIn} 0.5s ${delay}s ease-out both, ${gradientFlow} 15s ${delay}s ease infinite`,
                transition: "transform 0.3s ease",
                "&:hover": { transform: "translate3d(-5px, -5px, 0)" },
                // Noise texture over the gradient.
                "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url("${project.noise.src}")`,
                    backgroundSize: "cover",
                    opacity: 0.4,
                    pointerEvents: "none",
                },
            }}
        >
            <CardActionArea
                href={project.href}
                target="_blank"
                rel="noreferrer"
                sx={{ position: "relative", zIndex: 1, minHeight: { xs: 130, sm: 155 } }}
            >
                <CardContent sx={{ filter: "drop-shadow(0 0 5px rgb(0 0 0 / 50%))" }}>
                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: "space-between",
                            alignItems: "center",
                            fontSize: { xs: 12, sm: 18 },
                        }}
                    >
                        <Chip
                            avatar={
                                <Avatar
                                    variant="square"
                                    src={project.icon.src}
                                    alt=""
                                    sx={{ bgcolor: "transparent" }}
                                />
                            }
                            label={project.language}
                            sx={{
                                color: "white",
                                bgcolor: "transparent",
                                fontSize: { xs: 12, sm: 20 },
                            }}
                        />
                        <Typography component="span" sx={{ fontSize: "inherit" }}>
                            {project.date}
                        </Typography>
                    </Stack>
                    <Typography
                        variant="h3"
                        component="h3"
                        sx={{ mt: 1, fontSize: { xs: 16, md: 24, lg: 28 } }}
                    >
                        {project.title}
                    </Typography>
                    <Typography sx={{ mt: 0.5, fontSize: { xs: 12, md: 16, lg: 20 }, fontWeight: 500 }}>
                        {project.description}
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    );
};
