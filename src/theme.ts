"use client";

import { createTheme } from "@mui/material/styles";

declare module "@mui/material/Typography" {
    interface TypographyPropsVariantOverrides {
        gradient: true;
    }
}

declare module "@mui/material/styles" {
    interface TypographyVariants {
        gradient: React.CSSProperties;
    }
    interface TypographyVariantsOptions {
        gradient?: React.CSSProperties;
    }
}

const gradientText = "linear-gradient(0deg, #6970cd, #d6b3f3)";

export const theme = createTheme({
    cssVariables: true,
    palette: {
        mode: "dark",
        primary: { main: "#a77acd" },
        secondary: { main: "#6970cd" },
        background: {
            default: "#210225",
            paper: "#38033f",
        },
        text: {
            primary: "#fbeff4",
            secondary: "#c0c0c0",
        },
        divider: "rgba(190, 140, 255, 0.18)",
    },
    shape: { borderRadius: 10 },
    typography: {
        fontFamily: 'var(--font-sans), "DM Sans", sans-serif',
        h1: { fontSize: "1.375rem", fontWeight: 500 },
        h2: { fontSize: "2rem", fontWeight: 500 },
        h3: { fontSize: "1.75rem", fontWeight: 700 },
        // Purple gradient text used for headings and highlights.
        gradient: {
            fontSize: "2.25rem",
            fontWeight: 500,
            lineHeight: 1.3,
            backgroundImage: gradientText,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
        },
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                "html, body": {
                    minHeight: "100vh",
                    overflowX: "hidden",
                },
                // Quick repeated taps (like switching tabs) are treated as taps instead
                // of a double-tap zoom, which was swallowing the second tap on phones.
                "a, button": { touchAction: "manipulation" },
                "body::before": {
                    content: '""',
                    position: "fixed",
                    inset: 0,
                    zIndex: -1,
                    background:
                        "radial-gradient(circle at 20% 30%, #ff00ff55, transparent 40%), radial-gradient(circle at 80% 60%, #00ffff55, transparent 40%)",
                },
                "::-webkit-scrollbar": { width: 6 },
                "::-webkit-scrollbar-track": { background: "transparent" },
                "::-webkit-scrollbar-thumb": {
                    background: "rgba(190, 140, 255, 0.3)",
                    borderRadius: 50,
                },
                "@media (prefers-reduced-motion: reduce)": {
                    "*, *::before, *::after": {
                        animationDuration: "0.01ms !important",
                        animationIterationCount: "1 !important",
                        transitionDuration: "0.01ms !important",
                    },
                },
            },
        },
        MuiLink: {
            defaultProps: { underline: "none", color: "inherit" },
        },
        MuiButton: {
            defaultProps: { disableElevation: true, color: "inherit" },
            styleOverrides: {
                root: { textTransform: "none", fontSize: "1rem" },
            },
        },
    },
});
