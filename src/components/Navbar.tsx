"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import { Email, Folder, Home, LogoGithub, LogoLinkedin } from "@carbon/icons-react";
import { Glass } from "./Glass";

const links = [
    { href: "/", label: "Home", icon: <Home size={20} /> },
    { href: "/projects", label: "Projects", icon: <Folder size={20} /> },
];

const socials = [
    {
        href: "https://github.com/Skarless",
        label: "GitHub",
        icon: <LogoGithub size={18} />,
    },
    {
        href: "https://www.linkedin.com/in/scarlett-kadan-705aa8294/",
        label: "LinkedIn",
        icon: <LogoLinkedin size={18} />,
    },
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
        left: { xs: 12, sm: 8 },
        right: { xs: 12, sm: 8 },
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

    return (
        <Glass
            component="nav"
            aria-label="Main"
            elevation={0}
            sx={{ width: "100%", maxWidth: 1000, zIndex: 10 }}
        >
            <Toolbar sx={{ minHeight: 70, gap: 1, position: "relative", zIndex: 1 }}>
                <Avatar
                    component={NextLink}
                    href="/"
                    aria-label="Home"
                    variant="rounded"
                    sx={{
                        width: 44,
                        height: 44,
                        mr: 1,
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
                    spacing={{ xs: 1, sm: 0.5 }}
                    sx={{ flexGrow: 1, justifyContent: { xs: "flex-end", sm: "flex-start" } }}
                >
                    {links.map(({ href, label: text, icon }) => {
                        const active =
                            href === "/" ? pathname === "/" : pathname.startsWith(href);
                        return (
                            <Button
                                key={href}
                                component={NextLink}
                                href={href}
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
                        href="mailto:contact@kadan.live"
                        aria-label="Contact"
                        startIcon={<Email size={20} />}
                        sx={underline(false)}
                    >
                        <Box component="span" sx={label}>
                            Contact
                        </Box>
                    </Button>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ display: { xs: "none", md: "flex" } }}>
                    {socials.map(({ href, label: text, icon }) => (
                        <IconButton
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={text}
                            color="inherit"
                            sx={{ outline: "2px solid", outlineColor: "text.primary" }}
                        >
                            {icon}
                        </IconButton>
                    ))}
                </Stack>
            </Toolbar>
        </Glass>
    );
};
