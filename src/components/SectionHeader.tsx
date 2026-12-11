"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { CarbonIconType } from "@carbon/icons-react";

type Props = {
    icon: CarbonIconType;
    title: string;
    /** Heading level for the title. */
    component?: "h1" | "h2";
};

/** Icon + title + divider, used at the top of glass sections. */
export const SectionHeader: React.FC<Props> = ({ icon: Icon, title, component = "h2" }) => (
    <>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Box aria-hidden="true" sx={{ display: "flex", color: "primary.main" }}>
                <Box component={Icon} size={28} sx={{ width: { xs: 22, sm: 28 }, height: "auto" }} />
            </Box>
            <Typography variant="h2" component={component} sx={{ fontSize: { xs: 24, sm: 32 } }}>
                {title}
            </Typography>
        </Stack>
        <Divider sx={{ my: 2.5, borderBottomWidth: 2, borderRadius: 50 }} />
    </>
);
