"use client";

import Chip, { type ChipProps } from "@mui/material/Chip";

/** Soft purple chip used for skills and project languages. */
export const Tag: React.FC<ChipProps> = ({ sx, ...props }) => (
    <Chip
        {...props}
        sx={[
            {
                height: 36,
                px: 0.5,
                borderRadius: 2,
                fontSize: 15,
                fontWeight: 600,
                color: "#ecdcf8",
                bgcolor: "rgba(167, 122, 205, 0.16)",
                border: "1px solid rgba(190, 140, 255, 0.28)",
                transition: "background-color 0.2s, transform 0.2s",
                "& .MuiChip-icon": { color: "inherit", ml: 1 },
            },
            ...(Array.isArray(sx) ? sx : [sx]),
        ]}
    />
);
