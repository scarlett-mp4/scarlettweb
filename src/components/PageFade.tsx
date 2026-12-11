"use client";

import Box from "@mui/material/Box";
import { fadeIn, PAGE_FADE_S } from "../animations";

/** Fades its children in when the page loads. */
export const PageFade: React.FC<React.PropsWithChildren> = ({ children }) => (
    <Box sx={{ opacity: 0, animation: `${fadeIn} ${PAGE_FADE_S}s ease-out both` }}>
        {children}
    </Box>
);
