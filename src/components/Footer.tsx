"use client";

import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { contacts } from "../data/socials";
import { Glass } from "./Glass";

export const Footer: React.FC = () => {
    return (
        <Glass
            component="footer"
            elevation={0}
            sx={{ width: "100%", maxWidth: 1000, mt: "auto" }}
        >
            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 1.5, sm: 2 }}
                sx={{
                    position: "relative",
                    zIndex: 1,
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: { xs: 2.5, sm: 4 },
                    py: { xs: 2.5, sm: 2 },
                }}
            >
                <Typography sx={{ color: "text.secondary", fontSize: 15 }}>
                    © {new Date().getFullYear()} Scarlett Kadan
                </Typography>

                <Stack direction="row" spacing={0.5} component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
                    {contacts.map(({ href, label, icon }) => {
                        const external = href.startsWith("http");
                        return (
                            <li key={href}>
                                <Tooltip title={label}>
                                    <IconButton
                                        href={href}
                                        aria-label={label}
                                        {...(external && { target: "_blank", rel: "noreferrer" })}
                                        sx={{
                                            p: 1.25,
                                            color: "text.secondary",
                                            transition: "color 0.2s ease-in-out",
                                            "&:hover": { color: "text.primary", bgcolor: "transparent" },
                                        }}
                                    >
                                        {icon}
                                    </IconButton>
                                </Tooltip>
                            </li>
                        );
                    })}
                </Stack>
            </Stack>
        </Glass>
    );
};
