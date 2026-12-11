/** Languages with an icon in ProjectCard. */
export type Language = "React" | "Java" | "MIPS Assembly" | "C";

export type Project = {
    title: string;
    description: string;
    /** Display date, e.g. "February 2024". */
    date: string;
    /** Omitted for confidential projects. */
    language?: Language;
    /** Three accent colors for the card's top bar and glow. */
    colors: [string, string, string];
    /** Omitted for projects that can't be linked yet; the card isn't clickable. */
    href?: string;
    /** Unreleased work: shows a "Confidential" tag instead of a language. */
    confidential?: boolean;
};

export const projects: Project[] = [
    {
        title: "Unannounced Belden Project 🔒",
        description:
            "A new project I started with Belden's Solution Development team. It hasn't been released yet, so I can't share the details just yet. Stay tuned!",
        date: "May 2026 – Present",
        confidential: true,
        colors: ["#004990", "#6a3fd1", "#00a3e0"],
    },
    {
        title: "Alpha Compiler ⚙️",
        description:
            "A working compiler for the \"alpha\" programming language, built for CSE 443: Compilers at the University at Buffalo. It takes alpha code and converts it into valid x86 assembly, which can then be assembled using gcc.",
        date: "January – May 2025",
        language: "C",
        colors: ["#1e3a8a", "#5b21b6", "#0ea5e9"],
        href: "https://git.deck.sh/scarlett/compiler-the-translators",
    },
    {
        title: "kadan.live 💻",
        description:
            "My personal website, built with React. You're looking at it right now!",
        date: "February 2024",
        language: "React",
        colors: ["#3252a8", "#8132a8", "#de2349"],
        href: "https://github.com/Skarless/scarlettweb",
    },
    {
        title: "Belden Jukebox 🎵",
        description:
            "With Illinois Tech Robotics, we're building a jukebox styled machine to display Belden products on the show floor. I'm building the frontend UI with React!",
        date: "January 2024",
        language: "React",
        colors: ["#004990", "#002554", "#007cbe"],
        href: "https://git.myitr.org/Jukebox/jukebox-web",
    },
    {
        title: "MIPS Encoder & Decoder 🔑",
        description:
            "A MIPS hamming encoder and decoder built entirely in MIPS assembly. This was built for CS 350 at Illinois Tech.",
        date: "November 2023",
        language: "MIPS Assembly",
        colors: ["#ff00cc", "#ff8cb6", "#800fbd"],
        href: "https://github.com/Skarless/mips-error-detection",
    },
    {
        title: "IllinoisTechRobotics.org 🤖",
        description:
            "ITR's website, built and designed by me with help from other club members too!",
        date: "August 2023",
        language: "React",
        colors: ["#4f4f4f", "#de2723", "#e86417"],
        href: "https://git.myitr.org/scarlett/ITR-Website",
    },
    {
        title: "Inventory Manager 🧦",
        description:
            "A JavaFX inventory manager solution for a hypothetical store. This was built for CS 201 at Illinois Tech.",
        date: "November 2022",
        language: "Java",
        colors: ["#4a4a4a", "#690909", "#bd5c17"],
        href: "https://github.com/Skarless/inventory-manager",
    },
];
