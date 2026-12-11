/** Languages with an icon in ProjectCard. */
export type Language = "React" | "Java" | "MIPS Assembly";

export type Project = {
    title: string;
    description: string;
    /** Display date, e.g. "February 2024". */
    date: string;
    language: Language;
    /** Three accent colors for the card's top bar and glow. */
    colors: [string, string, string];
    href: string;
};

export const projects: Project[] = [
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
    {
        title: "Manhunt: Minecraft Plugin 🎮",
        description:
            "A Minecraft plugin that adds a manhunt gamemode to the game. This was built for fun with friends and is open source!",
        date: "May 2021",
        language: "Java",
        colors: ["#2aed11", "#55b578", "#d0ed11"],
        href: "https://www.spigotmc.org/resources/manhunt-hunter-vs-speedrunner.91938/",
    },
];
