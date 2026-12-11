"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import { Email, Folder, Home } from "@carbon/icons-react";
import { EMAIL, socials } from "../data/socials";
import { Glass } from "./Glass";

const links = [
    { href: "/", label: "Home", icon: <Home size={20} /> },
    { href: "/projects", label: "Projects", icon: <Folder size={20} /> },
];

// Underline under the current page's link.
const underline = (active: boolean) => ({
    position: "relative",
    borderRadius: 1,
    // Icon-only on narrow screens: no label gap, so the icon (and underline) stay centered.
    minWidth: { xs: 48, sm: 64 },
    minHeight: { xs: 48, sm: 0 },
    px: { xs: 2, sm: 1 },
    "& .MuiButton-startIcon": {
        mr: { xs: 0, sm: 1 },
        ml: { xs: 0, sm: -0.5 },
    },
    "&::after": {
        content: '""',
        position: "absolute",
        left: { xs: 6, sm: 2 },
        right: { xs: 6, sm: 2 },
        bottom: 0,
        height: 3,
        borderRadius: 100,
        bgcolor: "primary.main",
        transform: active ? "scaleX(1)" : "scaleX(0)",
        transition: "transform 0.3s ease-in-out",
    },
});

// Show only the icon on narrow screens; the label stays in aria-label.
const label = { display: { xs: "none", sm: "inline" } };

export const Navbar: React.FC = () => {
    const pathname = usePathname();
    // Next updates usePathname in a transition, so a quick second tap can leave the
    // underline behind. Move it right away on tap. The tapped tab only counts while
    // we're still on the page it was tapped from, so once navigation finishes the
    // real pathname takes over again.
    const [tapped, setTapped] = useState<{ href: string; from: string } | null>(null);
    // Forget the tap once the URL changes (including back/forward), using React's
    // "adjust state during render" pattern instead of an effect.
    const [lastPath, setLastPath] = useState(pathname);
    if (pathname !== lastPath) {
        setLastPath(pathname);
        setTapped(null);
    }
    const current = tapped && tapped.from === pathname ? tapped.href : pathname;

    return (
        <Glass
            component="nav"
            aria-label="Main"
            elevation={0}
            sx={{ width: "100%", maxWidth: 1000, zIndex: 10 }}
        >
            <Toolbar
                sx={{
                    // Logo | links | socials. Equal outer columns keep the links centered.
                    display: "grid",
                    gridTemplateColumns: { xs: "auto 1fr", sm: "1fr auto 1fr" },
                    alignItems: "center",
                    minHeight: { xs: 76, sm: 84 },
                    px: { xs: 2.5, sm: 4 },
                    py: 1,
                    position: "relative",
                    zIndex: 1,
                }}
            >
                <Avatar
                    component={NextLink}
                    href="/"
                    aria-label="Home"
                    variant="rounded"
                    sx={{
                        width: 44,
                        height: 44,
                        justifySelf: "start",
                        bgcolor: "primary.main",
                        color: "text.primary",
                        textDecoration: "none",
                        borderRadius: 3.5,
                        fontSize: 22,
                        fontWeight: 600,
                    }}
                >
                    sk
                </Avatar>

                <Stack
                    direction="row"
                    spacing={{ xs: 1.5, sm: 2.5 }}
                    sx={{ justifySelf: { xs: "end", sm: "center" } }}
                >
                    {links.map(({ href, label: text, icon }) => {
                        const active =
                            href === "/" ? current === "/" : current.startsWith(href);
                        return (
                            <Button
                                key={href}
                                component={NextLink}
                                href={href}
                                onClick={() => setTapped({ href, from: pathname })}
                                aria-label={text}
                                aria-current={active ? "page" : undefined}
                                startIcon={icon}
                                sx={underline(active)}
                            >
                                <Box component="span" sx={label}>
                                    {text}
                                </Box>
                            </Button>
                        );
                    })}
                    <Button
                        href={`mailto:${EMAIL}`}
                        aria-label="Contact"
                        startIcon={<Email size={20} />}
                        sx={underline(false)}
                    >
                        <Box component="span" sx={label}>
                            Contact
                        </Box>
                    </Button>
                </Stack>

                <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ display: { xs: "none", sm: "flex" }, justifySelf: "end" }}
                >
                    {socials.map(({ href, label: text, icon }) => (
                        <IconButton
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={text}
                            sx={{
                                p: 1.25,
                                color: "text.secondary",
                                transition: "color 0.2s ease-in-out",
                                "&:hover": { color: "text.primary", bgcolor: "transparent" },
                            }}
                        >
                            {icon}
                        </IconButton>
                    ))}
                </Stack>
            </Toolbar>
        </Glass>
    );
};
