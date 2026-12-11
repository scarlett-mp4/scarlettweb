"use client";

import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";

const SIZE_PX = 900;

/**
 * Soft purple light that follows the mouse behind the page content.
 * Only shown on devices with a precise pointer that can hover (not touch screens).
 */
export const MouseGlow: React.FC = () => {
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        let frame = 0;
        let x = 0;
        let y = 0;

        // Position is written straight to the element, once per frame, so moving
        // the mouse never re-renders React.
        const draw = () => {
            frame = 0;
            el.style.transform = `translate3d(${x - SIZE_PX / 2}px, ${y - SIZE_PX / 2}px, 0)`;
        };

        const onMove = (e: PointerEvent) => {
            x = e.clientX;
            y = e.clientY;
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
                background:
                    "radial-gradient(circle closest-side, rgba(190, 110, 255, 0.22), rgba(120, 60, 220, 0.1) 45%, transparent)",
                mixBlendMode: "screen",
                transition: "opacity 0.4s ease",
                willChange: "transform",
            }}
        />
    );
};
