"use client";

import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { keyframes } from "@mui/material/styles";
import { PAGE_DELAY_S, riseIn } from "../animations";
import sparkle from "../assets/svgs/sparkle.svg";

const titles = ["student🎓", "developer💻", "leader💡", "creator🎨"];
const ROTATE_MS = 5000;

const glitchClip = keyframes`
    0% { clip-path: inset(10% 0 60% 0); }
    10% { clip-path: inset(0 0 100% 0); }
    30% { clip-path: inset(55% 0 15% 0); }
    45% { clip-path: inset(0 0 100% 0); }
    70% { clip-path: inset(30% 0 40% 0); }
    85% { clip-path: inset(0 0 100% 0); }
`;

const twinkleA = keyframes`
    0%, 100% { opacity: 1; transform: rotate(10deg); }
    50% { opacity: 0.05; transform: rotate(30deg) translate(10px, 10px); }
`;

const twinkleB = keyframes`
    0%, 100% { opacity: 0.05; transform: rotate(10deg); }
    50% { opacity: 1; transform: rotate(-10deg) translate(-10px, -10px); }
`;

const sparkles = [
    // Left pair sits low, right pair sits high, like the original design.
    { bottom: "10%", left: "18%", size: 36, anim: twinkleA },
    { bottom: "24%", left: "8%", size: 24, anim: twinkleB, invert: true },
    { top: "6%", right: "12%", size: 36, anim: twinkleA },
    { top: "22%", right: "3%", size: 24, anim: twinkleB, invert: true },
];

const generic = { fontSize: { xs: 24, sm: 32, md: 42 }, color: "white" };

const line = (delay: number, ml: object | number, alignItems = "baseline") => ({
    alignItems,
    ml,
    my: 0.6,
    opacity: 0,
    animation: `${riseIn} 0.5s ${PAGE_DELAY_S + delay}s ease-out both`,
});

export const Intro: React.FC = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(
            () => setIndex((i) => (i + 1) % titles.length),
            ROTATE_MS
        );
        return () => clearInterval(id);
    }, []);

    return (
        <Box component="section" sx={{ position: "relative", display: "flex", p: { xs: 0, sm: 3 } }}>
            {sparkles.map(({ size, anim, invert, ...pos }, i) => (
                <Box
                    key={i}
                    component="img"
                    src={sparkle.src}
                    alt=""
                    aria-hidden="true"
                    sx={{
                        ...pos,
                        position: "absolute",
                        width: { xs: size / 1.3, sm: size },
                        pointerEvents: "none",
                        filter: invert ? "invert(1) brightness(2)" : undefined,
                        animation: `${anim} 10s ease-in-out infinite`,
                    }}
                />
            ))}

            <Typography
                component="h1"
                variant="inherit"
                sx={{ filter: "drop-shadow(0 0 10px rgb(0 0 0 / 26%))" }}
            >
                <Stack component="span" direction="row" spacing={1.25} sx={line(0, 0)}>
                    <Typography component="span" sx={generic}>
                        👋 Hello, my name
                    </Typography>
                </Stack>

                <Stack
                    component="span"
                    direction="row"
                    spacing={1.25}
                    sx={line(0.2, { xs: 3, sm: 10, md: "150px" })}
                >
                    <Typography component="span" sx={generic}>
                        is
                    </Typography>
                    <Typography
                        component="span"
                        variant="gradient"
                        sx={{ fontSize: { xs: 34, sm: 46, md: 56 }, fontWeight: 700 }}
                    >
                        Scarlett Kadan
                    </Typography>
                </Stack>

                <Stack
                    component="span"
                    direction="row"
                    spacing={1.25}
                    sx={line(0.4, { xs: 6, sm: 20, md: "300px" }, "center")}
                >
                    <Typography component="span" sx={generic}>
                        I&apos;m a
                    </Typography>
                    <Box
                        component="span"
                        sx={{
                            display: "grid",
                            placeItems: "center",
                            minWidth: { xs: 170, sm: 190, md: 200 },
                            px: { xs: 3, md: 2.5 },
                            py: { xs: 1.25, md: 1 },
                            borderRadius: { xs: 3, md: 4 },
                            backgroundImage: "linear-gradient(-45deg, #474747, rgb(107 107 107))",
                            boxShadow: "10px 10px 5px 0 rgb(0 0 0 / 25%)",
                        }}
                    >
                        {/* All words share one grid cell: the card sizes to the longest one and
                            words crossfade instead of snapping. */}
                        {titles.map((word, i) => {
                            const active = i === index;
                            return (
                                <Typography
                                    key={word}
                                    component="span"
                                    data-text={word}
                                    aria-hidden={!active}
                                    sx={{
                                        gridArea: "1 / 1",
                                        position: "relative",
                                        textAlign: "center",
                                        color: "white",
                                        fontSize: { xs: 20, sm: 22, md: 24 },
                                        letterSpacing: { xs: 2, sm: 2, md: 3 },
                                        opacity: active ? 1 : 0,
                                        transform: active ? "translateY(0)" : "translateY(10px)",
                                        filter: active ? "blur(0)" : "blur(4px)",
                                        transition:
                                            "opacity 0.6s ease, transform 0.6s ease, filter 0.6s ease",
                                        // Two offset colored copies of the text give the glitch effect.
                                        "&::before, &::after": {
                                            content: "attr(data-text)",
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            opacity: 0.7,
                                            animation: `${glitchClip} 2.5s step-end infinite`,
                                        },
                                        "&::before": { color: "#e0287d", transform: "translate(3px, 1px)" },
                                        "&::after": {
                                            color: "#1bc7fb",
                                            transform: "translate(-3px, -1px)",
                                            animationDuration: "3.1s",
                                        },
                                    }}
                                >
                                    {word}
                                </Typography>
                            );
                        })}
                    </Box>
                </Stack>
            </Typography>
        </Box>
    );
};
