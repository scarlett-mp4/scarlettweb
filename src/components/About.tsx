"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PAGE_DELAY_S, riseIn } from "../animations";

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

const Bold: React.FC<React.PropsWithChildren> = ({ children }) => (
    <Typography component="strong" sx={{ fontWeight: 700, color: "text.primary" }}>
        {children}
    </Typography>
);

export const About: React.FC = () => {
    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                maxWidth: 640,
                opacity: 0,
                animation: `${riseIn} 0.5s ${PAGE_DELAY_S + 0.2}s ease-out both`,
            }}
        >
            <Divider sx={{ borderBottomWidth: 4, borderRadius: 50 }} />
            <Stack direction="row" sx={{ mt: 5, mb: 2.5 }}>
                <Typography
                    aria-hidden="true"
                    sx={{
                        width: 70,
                        flexShrink: 0,
                        textAlign: "center",
                        fontSize: 32,
                        display: { xs: "none", sm: "block" },
                    }}
                >
                    ✏
                </Typography>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="h2" sx={{ mt: 0.5, mb: 1.25, fontSize: { xs: 24, sm: 32 } }}>
                        About
                    </Typography>
                    <Typography
                        color="text.secondary"
                        sx={{ fontSize: { xs: 16, sm: 20 }, mb: 2 }}
                    >
                        Hello, my name is <Bold>Scarlett</Bold>. I&apos;m a{" "}
                        {/* Depends on the current date, so the client value wins over the prerendered one. */}
                        <span suppressHydrationWarning>{ageInWords(BIRTHDAY)}</span>{" "}
                        developer from <Bold>New York State</Bold>. I&apos;m currently in
                        my fourth year of college, working towards earning a
                        Bachelor&apos;s Degree in <Bold>Computer Science</Bold>.
                    </Typography>
                    <Typography sx={{ fontSize: { xs: 16, sm: 20 }, fontWeight: 700 }}>
                        Here are some of the languages and technologies I&apos;ve worked
                        with:
                    </Typography>
                    <List dense disablePadding sx={{ mt: 1, ml: 1.5 }}>
                        {skills.map((skill) => (
                            <ListItem key={skill} disableGutters disablePadding>
                                <ListItemText
                                    primary={`• ${skill}`}
                                    slotProps={{
                                        primary: {
                                            variant: "gradient",
                                            sx: { fontSize: { xs: 16, sm: 20 }, fontWeight: 700 },
                                        },
                                    }}
                                />
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Stack>
            <Divider sx={{ borderBottomWidth: 4, borderRadius: 50 }} />
        </Box>
    );
};
