import { About } from "../components/About";
import { Intro } from "../components/Intro";
import styles from "./home.module.css";

export default function HomePage() {
    return (
        <div className={styles.home}>
            <Intro />
            <About />
        </div>
    );
}
