import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { About } from "../components/About";
import { Intro } from "../components/Intro";

export default function HomePage() {
    return (
        <Container maxWidth="md">
            <Stack spacing={{ xs: 5, md: 8 }} sx={{ alignItems: "center" }}>
                <Intro />
                <About />
            </Stack>
        </Container>
    );
}
