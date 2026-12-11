import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { About } from "../components/About";
import { Intro } from "../components/Intro";

export default function HomePage() {
    return (
        <Container maxWidth="xl">
            <Stack
                direction={{ xs: "column", xl: "row" }}
                spacing={4}
                sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
                <Intro />
                <About />
            </Stack>
        </Container>
    );
}
