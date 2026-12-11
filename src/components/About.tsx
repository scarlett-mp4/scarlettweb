"use client";

import NextLink from "next/link";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { User } from "@carbon/icons-react";
import { PAGE_DELAY_S, riseIn } from "../animations";
import { Glass } from "./Glass";

const skills = [
    "JavaScript",
    "React",
    "Java",
    "Python",
    "C/C++",
    "Docker",
    "SQL",
    "Proxmox",
    "Linux",
];

// Emphasis inside body text. `variant="inherit"` keeps the same font size,
// line height and family as the surrounding paragraph; only the weight changes.
const Bold: React.FC<React.PropsWithChildren> = ({ children }) => (
    <Typography
        component="strong"
        variant="inherit"
        sx={{ fontWeight: 700, color: "text.primary" }}
    >
        {children}
    </Typography>
);

const body = {
    fontSize: { xs: 16, sm: 18 },
    lineHeight: 1.75,
    color: "rgba(251, 239, 244, 0.88)",
};

export const About: React.FC = () => {
    return (
        <Glass
            component="section"
            elevation={0}
            sx={{
                width: "100%",
                maxWidth: 720,
                opacity: 0,
                animation: `${riseIn} 0.5s ${PAGE_DELAY_S + 0.2}s ease-out both`,
            }}
        >
            {/* Keep content above the glass highlight overlays. */}
            <Box sx={{ position: "relative", zIndex: 1, p: { xs: 3, sm: 5 } }}>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    <Box aria-hidden="true" sx={{ display: "flex", color: "primary.main" }}>
                        <Box component={User} size={28} sx={{ width: { xs: 22, sm: 28 }, height: "auto" }} />
                    </Box>
                    <Typography variant="h2" component="h2" sx={{ fontSize: { xs: 24, sm: 32 } }}>
                        About
                    </Typography>
                </Stack>

                <Divider sx={{ my: 2.5, borderBottomWidth: 2, borderRadius: 50 }} />

                <Typography sx={body}>
                    👋 Hi, I&apos;m <Bold>Scarlett</Bold>, a developer from{" "}
                    <Bold>New York State</Bold>, now based in <Bold>Chicago</Bold> as a{" "}
                    <Bold>Senior Engineer</Bold> for the Solution Development team at{" "}
                    <Bold>Belden Inc.</Bold> I joined Belden as a Software PLM intern and
                    came on board full-time after graduating with my{" "}
                    <Bold>B.S. in Computer Science</Bold> from the University at Buffalo
                    in 2026.
                </Typography>

                <Typography sx={{ ...body, mt: 2.5 }}>
                    ➡️ I got my start in tech through hands-on projects: serving on the
                    executive board of <Bold>Illinois Tech Robotics</Bold>, leading UI/UX
                    on the <Bold>Belden Jukebox Project</Bold>, and building my personal
                    site from scratch in React. That project-first mindset still drives
                    how I work. I like shipping real things people can use. See more on
                    my{" "}
                    <Link
                        component={NextLink}
                        href="/projects"
                        underline="always"
                        sx={{ fontWeight: 700, color: "text.primary" }}
                    >
                        projects page
                    </Link>
                    .
                </Typography>

                <Typography sx={{ ...body, mt: 3, fontWeight: 600, color: "text.primary" }}>
                    👩‍💻 Tech I work with:
                </Typography>

                <Stack
                    direction="row"
                    useFlexGap
                    spacing={1.25}
                    sx={{ mt: 2, flexWrap: "wrap" }}
                >
                    {skills.map((skill) => (
                        <Chip
                            key={skill}
                            label={skill}
                            sx={{
                                height: 36,
                                px: 0.5,
                                borderRadius: 2,
                                fontSize: 15,
                                fontWeight: 600,
                                color: "#ecdcf8",
                                bgcolor: "rgba(167, 122, 205, 0.16)",
                                border: "1px solid rgba(190, 140, 255, 0.28)",
                                transition: "background-color 0.2s, transform 0.2s",
                                "&:hover": {
                                    bgcolor: "rgba(167, 122, 205, 0.3)",
                                    transform: "translateY(-2px)",
                                },
                            }}
                        />
                    ))}
                    <Typography
                        component="span"
                        sx={{ alignSelf: "center", ml: 0.5, color: "text.secondary", fontSize: 15 }}
                    >
                        and more…
                    </Typography>
                </Stack>
            </Box>
        </Glass>
    );
};
