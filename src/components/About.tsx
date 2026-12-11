"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { User } from "@carbon/icons-react";
import { PAGE_DELAY_S, riseIn } from "../animations";
import { Glass } from "./Glass";

const BIRTHDAY = new Date("2004-05-17");

const skills = [
    "Javascript",
    "HTML + CSS",
    "React",
    "Java",
    "Python",
    "C#",
    "MySQL",
];

const ones = [
    "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
    "seventeen", "eighteen", "nineteen",
];
const tens = ["", "", "twenty", "thirty", "forty", "fifty"];

function ageInWords(birthday: Date, today = new Date()): string {
    let age = today.getFullYear() - birthday.getFullYear();
    const beforeBirthday =
        today.getMonth() < birthday.getMonth() ||
        (today.getMonth() === birthday.getMonth() &&
            today.getDate() < birthday.getDate());
    if (beforeBirthday) age--;

    if (age >= 60) return `${age}-year-old`;
    const words =
        age < 20
            ? ones[age]
            : tens[Math.floor(age / 10)] + (age % 10 ? `-${ones[age % 10]}` : "");
    return `${words}-year-old`;
}

// Emphasis inside body text. `variant="inherit"` keeps the same font size,
// line height and family as the surrounding paragraph; only the weight changes.
const Bold: React.FC<React.PropsWithChildren> = ({ children }) => (
    <Typography
        component="strong"
        variant="inherit"
        sx={{ fontWeight: 700, color: "text.primary" }}
    >
        {children}
    </Typography>
);

const body = {
    fontSize: { xs: 16, sm: 18 },
    lineHeight: 1.75,
    color: "rgba(251, 239, 244, 0.88)",
};

export const About: React.FC = () => {
    return (
        <Glass
            component="section"
            elevation={0}
            sx={{
                width: "100%",
                maxWidth: 720,
                opacity: 0,
                animation: `${riseIn} 0.5s ${PAGE_DELAY_S + 0.2}s ease-out both`,
            }}
        >
            {/* Keep content above the glass highlight overlays. */}
            <Box sx={{ position: "relative", zIndex: 1, p: { xs: 3, sm: 5 } }}>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    <Box aria-hidden="true" sx={{ display: "flex", color: "primary.main" }}>
                        <Box component={User} size={28} sx={{ width: { xs: 22, sm: 28 }, height: "auto" }} />
                    </Box>
                    <Typography variant="h2" component="h2" sx={{ fontSize: { xs: 24, sm: 32 } }}>
                        About
                    </Typography>
                </Stack>

                <Divider sx={{ my: 2.5, borderBottomWidth: 2, borderRadius: 50 }} />

                <Typography sx={body}>
                    Hello, my name is <Bold>Scarlett</Bold>. I&apos;m a{" "}
                    {/* Depends on the current date, so the client value wins over the prerendered one. */}
                    <span suppressHydrationWarning>{ageInWords(BIRTHDAY)}</span>{" "}
                    developer from <Bold>New York State</Bold>. I&apos;m currently in my
                    fourth year of college, working towards earning a Bachelor&apos;s
                    Degree in <Bold>Computer Science</Bold>.
                </Typography>

                <Typography sx={{ ...body, mt: 3, fontWeight: 600, color: "text.primary" }}>
                    Here are some of the languages and technologies I&apos;ve worked
                    with:
                </Typography>

                <Stack
                    direction="row"
                    useFlexGap
                    spacing={1.25}
                    sx={{ mt: 2, flexWrap: "wrap" }}
                >
                    {skills.map((skill) => (
                        <Chip
                            key={skill}
                            label={skill}
                            sx={{
                                height: 36,
                                px: 0.5,
                                borderRadius: 2,
                                fontSize: 15,
                                fontWeight: 600,
                                color: "#ecdcf8",
                                bgcolor: "rgba(167, 122, 205, 0.16)",
                                border: "1px solid rgba(190, 140, 255, 0.28)",
                                transition: "background-color 0.2s, transform 0.2s",
                                "&:hover": {
                                    bgcolor: "rgba(167, 122, 205, 0.3)",
                                    transform: "translateY(-2px)",
                                },
                            }}
                        />
                    ))}
                </Stack>
            </Box>
        </Glass>
    );
};
