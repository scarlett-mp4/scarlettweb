"use client";

import Box from "@mui/material/Box";
import { fadeIn, PAGE_FADE_S } from "../animations";

/**
 * Fades its children in when the page loads.
 *
 * The fill mode is "backwards", not "both": the first frame covers the delay, and
 * once the animation ends the element drops back to its normal, visible style.
 * Holding the last frame forever (with opacity 0 as the real style) made mobile
 * browsers flash things invisible when they redrew them during scrolling.
 */
export const PageFade: React.FC<React.PropsWithChildren> = ({ children }) => (
    <Box sx={{ animation: `${fadeIn} ${PAGE_FADE_S}s ease-out backwards` }}>
        {children}
    </Box>
);
