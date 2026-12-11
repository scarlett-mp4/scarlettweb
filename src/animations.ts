import { keyframes } from "@mui/material/styles";

/** Entrance animation shared by the page sections. */
export const riseIn = keyframes`
    from {
        opacity: 0;
        transform: perspective(1500px) rotateX(60deg) scale(0.9);
    }
    to {
        opacity: 1;
        transform: perspective(1500px) rotateX(0deg) scale(1);
    }
`;

/** Whole-page fade-in. */
export const fadeIn = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
`;

export const PAGE_FADE_S = 0.6;

/** Component animations start after the page fade has mostly finished, so they aren't missed. */
export const PAGE_DELAY_S = 0.3;
