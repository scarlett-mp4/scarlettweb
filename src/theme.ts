"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    cssVariables: true,
    palette: {
        primary: {
            main: "#000319",
        },
        secondary: {
            main: "#02051b",
        },
        background: {
            default: "#210225",
            paper: "#38033fff",
        },
        text: {
            primary: "#ffffff",
            secondary: "#bbbbbb",
        },
    },
    typography: {
        fontFamily: "var(--font-inter), Inter, sans-serif",
    },
    components: {
        MuiTypography: {
            styleOverrides: {
                h2: {
                    fontWeight: 800,
                    fontSize: "4rem",
                },
            },
        },
    },
});
