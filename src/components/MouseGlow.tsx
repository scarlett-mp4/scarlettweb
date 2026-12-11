"use client";

import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";

const SIZE_PX = 1600;
/** How quickly the glow catches up to the cursor each frame (0–1). Lower is softer. */
const EASE = 0.5;

/**
 * Soft purple light that drifts after the mouse behind the page content.
 * Only shown on devices with a precise pointer that can hover (not touch screens).
 */
export const MouseGlow: React.FC = () => {
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        let frame = 0;
        let started = false;
        let targetX = 0;
        let targetY = 0;
        let x = 0;
        let y = 0;

        // Position is written straight to the element, so moving the mouse never
        // re-renders React. The glow eases toward the cursor and stops when it arrives.
        const draw = () => {
            x += (targetX - x) * EASE;
            y += (targetY - y) * EASE;
            el.style.transform = `translate3d(${x - SIZE_PX / 2}px, ${y - SIZE_PX / 2}px, 0)`;
            const settled = Math.abs(targetX - x) < 0.5 && Math.abs(targetY - y) < 0.5;
            frame = settled ? 0 : requestAnimationFrame(draw);
        };

        const onMove = (e: PointerEvent) => {
            targetX = e.clientX;
            targetY = e.clientY;
            if (!started) {
                // Appear under the cursor rather than gliding in from the corner.
                started = true;
                x = targetX;
                y = targetY;
            }
            el.style.opacity = "1";
            if (!frame) frame = requestAnimationFrame(draw);
        };

        const onLeave = () => {
            el.style.opacity = "0";
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
        return () => {
            window.removeEventListener("pointermove", onMove);
            document.documentElement.removeEventListener("pointerleave", onLeave);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <Box
            ref={ref}
            aria-hidden="true"
            sx={{
                position: "fixed",
                top: 0,
                left: 0,
                width: SIZE_PX,
                height: SIZE_PX,
                borderRadius: "50%",
                pointerEvents: "none",
                opacity: 0,
                // A small brighter core marks the cursor; a wide, faint halo spreads out from it.
                background:
                    "radial-gradient(circle closest-side, rgba(200, 130, 255, 0.13) 0%, rgba(180, 110, 250, 0.07) 12%, rgba(150, 85, 235, 0.035) 35%, rgba(120, 60, 220, 0.012) 65%, transparent)",
                transition: "opacity 0.8s ease",
                willChange: "transform",
            }}
        />
    );
};
