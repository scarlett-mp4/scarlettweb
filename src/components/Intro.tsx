"use client";

import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { keyframes } from "@mui/material/styles";
import { PAGE_DELAY_S, riseIn } from "../animations";
import sparkle from "../assets/svgs/sparkle.svg";

const titles = ["engineer🛠️", "developer💻", "leader💡", "creator🎨"];
const ROTATE_MS = 5000;

/*
 * The intro is designed at its desktop size and scales as one piece.
 * Everything inside is sized in `em` relative to one base font size (DESIGN_BASE_PX
 * on desktop). That base shrinks with the container width, so the staircase
 * spacing, card and text keep the same proportions on every screen.
 */
/** Overall size of the intro. Raise or lower this to scale everything together. */
const SCALE = 1.05;
const DESIGN_BASE_PX = 42;
const DESIGN_WIDTH = 720;
const MAX_WIDTH_PX = DESIGN_WIDTH * SCALE;
/** Convert a design pixel value into em relative to the base size. */
const em = (px: number) => `${px / DESIGN_BASE_PX}em`;
/** A design pixel value, scaled, that shrinks with the container on narrow screens. */
const fluid = (px: number) => `min(${px * SCALE}px, ${(px / DESIGN_WIDTH) * 100}cqw)`;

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

const generic = { fontSize: "1em", color: "white" };

const line = (delay: number, ml: number, alignItems = "baseline") => ({
    alignItems,
    ml: em(ml),
    my: em(5),
    gap: em(10),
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
        <Box
            component="section"
            sx={{
                position: "relative",
                // On phones, use the full screen width instead of the page padding.
                width: { xs: "100vw", sm: "100%" },
                maxWidth: MAX_WIDTH_PX,
                flexShrink: 0,
                // Makes `cqw` units below resolve against this box's width.
                containerType: "inline-size",
            }}
        >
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
                        width: fluid(size),
                        pointerEvents: "none",
                        filter: invert ? "invert(1) brightness(2)" : undefined,
                        animation: `${anim} 10s ease-in-out infinite`,
                    }}
                />
            ))}

            <Typography
                component="h1"
                variant="inherit"
                sx={{
                    // Base size: desktop size, shrinking with the container.
                    fontSize: fluid(DESIGN_BASE_PX),
                    fontWeight: 500,
                    lineHeight: 1.25,
                    m: 0,
                    p: fluid(24),
                    filter: "drop-shadow(0 0 10px rgb(0 0 0 / 26%))",
                }}
            >
                <Stack component="span" direction="row" sx={line(0, 0)}>
                    <Typography component="span" sx={generic}>
                        👋 Hello, my name
                    </Typography>
                </Stack>

                <Stack component="span" direction="row" sx={line(0.2, 150)}>
                    <Typography component="span" sx={generic}>
                        is
                    </Typography>
                    <Typography
                        component="span"
                        variant="gradient"
                        sx={{ fontSize: em(56), fontWeight: 700, lineHeight: "inherit" }}
                    >
                        Scarlett Kadan
                    </Typography>
                </Stack>

                <Stack component="span" direction="row" sx={line(0.4, 300, "center")}>
                    <Typography component="span" sx={generic}>
                        I&apos;m a
                    </Typography>
                    <Box
                        component="span"
                        sx={{
                            display: "grid",
                            placeItems: "center",
                            minWidth: em(200),
                            px: em(20),
                            py: em(8),
                            ml:1,
                            borderRadius: em(16),
                            // Purple glass, matching the navbar and chips.
                            backgroundImage:
                                "linear-gradient(135deg, rgba(167, 122, 205, 0.38), rgba(105, 112, 205, 0.22))",
                            border: "1px solid rgba(190, 140, 255, 0.35)",
                            backdropFilter: "blur(6px) saturate(140%)",
                            "@media (hover: none)": { backdropFilter: "none" },
                            boxShadow: `0 ${em(10)} ${em(28)} rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.12)`,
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
                                        fontSize: em(24),
                                        lineHeight: 1.4,
                                        letterSpacing: "0.125em",
                                        opacity: active ? 1 : 0,
                                        transform: active ? "translateY(0)" : "translateY(0.4em)",
                                        filter: active ? "blur(0)" : "blur(0.15em)",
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
                                        "&::before": { color: "#e0287d", transform: "translate(0.125em, 0.04em)" },
                                        "&::after": {
                                            color: "#1bc7fb",
                                            transform: "translate(-0.125em, -0.04em)",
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
