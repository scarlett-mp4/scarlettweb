"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Folder } from "@carbon/icons-react";
import { PAGE_DELAY_S, riseIn } from "../animations";

/** Compact page title: icon + title with a one-line subtitle. */
export const ProjectsHeader: React.FC = () => (
    <Box
        component="header"
        sx={{ opacity: 0, animation: `${riseIn} 0.5s ${PAGE_DELAY_S}s ease-out both` }}
    >
        <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                gap: { xs: 0.5, sm: 2 },
            }}
        >
            <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                <Box aria-hidden="true" sx={{ display: "flex", color: "primary.main" }}>
                    <Folder size={24} />
                </Box>
                <Typography variant="h2" component="h1" sx={{ fontSize: { xs: 24, sm: 28 } }}>
                    Projects
                </Typography>
            </Stack>
            <Typography sx={{ color: "text.secondary", fontSize: { xs: 15, sm: 16 } }}>
                Things I&apos;ve worked on or am currently working on.
            </Typography>
        </Stack>
        <Divider sx={{ mt: 2, borderBottomWidth: 2, borderRadius: 50 }} />
    </Box>
);
