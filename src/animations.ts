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
