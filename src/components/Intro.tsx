"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import sparkle from "../assets/svgs/sparkle.svg";
import styles from "./Intro.module.css";

const titles = ["student🎓", "developer💻", "leader💡", "creator🎨"];
const ROTATE_MS = 5000;

export const Intro: React.FC = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(
            () => setIndex((i) => (i + 1) % titles.length),
            ROTATE_MS
        );
        return () => clearInterval(id);
    }, []);

    const title = titles[index];

    return (
        <section className={styles.spark}>
            {[1, 2, 3, 4].map((n) => (
                <Image
                    key={n}
                    src={sparkle}
                    alt=""
                    aria-hidden="true"
                    className={`${styles.sparkle} ${styles[`sparkle${n}`]}`}
                />
            ))}

            <h1 className={styles.intro}>
                <span className={`${styles.line} ${styles.l1}`}>
                    <span className={styles.generic}>👋 Hello, my name</span>
                </span>
                <span className={`${styles.line} ${styles.l2}`}>
                    <span className={styles.generic}>is</span>
                    <span className={styles.name}>Scarlett Kadan</span>
                </span>
                <span className={`${styles.line} ${styles.l3}`}>
                    <span className={styles.generic}>I&apos;m a</span>
                    <span className={styles.typing}>
                        <span key={title} className={styles.glitch} data-text={title}>
                            {title}
                        </span>
                    </span>
                </span>
            </h1>
        </section>
    );
};
