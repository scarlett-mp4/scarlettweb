"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Folder } from "@carbon/icons-react";
import { PAGE_DELAY_S, riseIn } from "../animations";
import { bodyText } from "../typography";
import { Glass } from "./Glass";
import { SectionHeader } from "./SectionHeader";

export const ProjectsHeader: React.FC = () => (
    <Glass
        component="header"
        elevation={0}
        sx={{
            opacity: 0,
            animation: `${riseIn} 0.5s ${PAGE_DELAY_S}s ease-out both`,
        }}
    >
        <Box sx={{ position: "relative", zIndex: 1, p: { xs: 3, sm: 5 } }}>
            <SectionHeader icon={Folder} title="Projects" component="h1" />
            <Typography sx={bodyText}>
                Here are some of the projects I&apos;ve worked on or am currently
                working on.
            </Typography>
        </Box>
    </Glass>
);
