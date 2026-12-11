"use client";

import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";

/** Dark, lightly transparent "glass" surface with a blurred backdrop. */
export const Glass = styled(Paper)<{ component?: React.ElementType }>({
    position: "relative",
    overflow: "hidden",
    borderRadius: 22,
    color: "white",
    background:
        "linear-gradient(180deg, rgba(90, 30, 140, 0.18) 0%, rgba(35, 10, 60, 0.1) 100%)",
    // Light blur so the grid lines stay visible.
    backdropFilter: "blur(6px) saturate(140%)",
    // Touch screens skip the blur: it has to be recomputed on every scroll frame
    // (the grid behind is fixed), which made content pop in late on phones.
    "@media (hover: none)": { backdropFilter: "none" },
    border: "1px solid rgba(170, 110, 255, 0.16)",
    boxShadow:
        "0 10px 28px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
    transform: "translateZ(0)",

    // Subtle purple-tinted refraction highlight.
    "&::before": {
        content: '""',
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background:
            "radial-gradient(800px 120px at 35% 0%, rgba(190, 140, 255, 0.14), rgba(190, 140, 255, 0) 60%), linear-gradient(120deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0) 35%, rgba(255, 255, 255, 0.04) 55%, rgba(255, 255, 255, 0))",
        opacity: 0.55,
        mixBlendMode: "screen",
    },

    // Edge vignette to seat it into the background.
    "&::after": {
        content: '""',
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.28))",
        opacity: 0.55,
        mixBlendMode: "multiply",
    },
});
