import { Email, LogoGithub, LogoLinkedin } from "@carbon/icons-react";

export const EMAIL = "contact@kadan.live";

export const socials = [
    {
        href: "https://github.com/scarlett-mp4",
        label: "GitHub",
        icon: <LogoGithub size={20} />,
    },
    {
        href: "https://www.linkedin.com/in/scarlett-kadan-705aa8294/",
        label: "LinkedIn",
        icon: <LogoLinkedin size={20} />,
    },
];

/** Socials plus email, for places that list every way to reach out. */
export const contacts = [
    ...socials,
    { href: `mailto:${EMAIL}`, label: "Email", icon: <Email size={20} /> },
];
