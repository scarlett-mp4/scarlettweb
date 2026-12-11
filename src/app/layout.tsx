import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { Footer } from "../components/Footer";
import { GridPattern } from "../components/GridPattern";
import { MouseGlow } from "../components/MouseGlow";
import { Navbar } from "../components/Navbar";
import { PageFade } from "../components/PageFade";
import { theme } from "../theme";
import { baseOpenGraph, baseTwitter, site } from "../site";

const dmSans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: {
        // The home page uses the default; child pages fill in the template.
        default: `${site.name} | Home`,
        template: `${site.name} | %s`,
    },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    alternates: { canonical: "/" },
    icons: {
        icon: [
            { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
            { url: "/favicon.svg", type: "image/svg+xml" },
        ],
        shortcut: "/favicon.ico",
        apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    },
    manifest: "/site.webmanifest",
    openGraph: {
        ...baseOpenGraph,
        url: "/",
        title: site.name,
        description: site.description,
    },
    twitter: {
        ...baseTwitter,
        title: site.name,
        description: site.description,
    },
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={dmSans.variable}>
            <body>
                <AppRouterCacheProvider>
                    <ThemeProvider theme={theme}>
                        <CssBaseline />
                        {/* Outside PageFade so its fixed position is always relative to the viewport. */}
                        <MouseGlow />
                        <PageFade>
                        <Box
                            aria-hidden="true"
                            sx={{
                                position: "fixed",
                                inset: 0,
                                // Clip sideways only. The grid bleeds past the top
                                // and bottom so it shows during mobile overscroll.
                                overflowX: "clip",
                                pointerEvents: "none",
                            }}
                        >
                            <GridPattern />
                        </Box>
                        <Box
                            sx={{
                                position: "relative",
                                zIndex: 1,
                                minHeight: "100vh",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                gap: 4,
                                px: 2,
                                pt: 3,
                                pb: 3,
                            }}
                        >
                            <Navbar />
                            <Box
                                component="main"
                                sx={{
                                    width: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    // Breathing room between the navbar and page content.
                                    pt: { xs: 4, md: 8 },
                                    pb: { xs: 4, md: 8 },
                                }}
                            >
                                {children}
                            </Box>
                            <Footer />
                        </Box>
                        </PageFade>
                    </ThemeProvider>
                </AppRouterCacheProvider>
            </body>
        </html>
    );
}
