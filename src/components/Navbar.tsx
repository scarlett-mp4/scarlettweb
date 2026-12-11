"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import homeIcon from "../assets/svgs/home.svg";
import projectsIcon from "../assets/svgs/projects.svg";
import contactIcon from "../assets/svgs/contact.svg";
import githubIcon from "../assets/svgs/github.svg";
import linkedinIcon from "../assets/svgs/linkedin.svg";
import styles from "./Navbar.module.css";

const links = [
    { href: "/", label: "Home", icon: homeIcon },
    { href: "/projects", label: "Projects", icon: projectsIcon },
];

const socials = [
    {
        href: "https://github.com/Skarless",
        label: "GitHub",
        icon: githubIcon,
    },
    {
        href: "https://www.linkedin.com/in/scarlett-kadan-705aa8294/",
        label: "LinkedIn",
        icon: linkedinIcon,
    },
];

export const Navbar: React.FC = () => {
    const pathname = usePathname();

    return (
        <nav className={`glass ${styles.nav}`} aria-label="Main">
            <Link href="/" className={styles.logo} aria-label="Home">
                sk
            </Link>
            <ul className={styles.links}>
                {links.map(({ href, label, icon }) => {
                    const active =
                        href === "/" ? pathname === "/" : pathname.startsWith(href);
                    return (
                        <li key={href}>
                            <Link
                                href={href}
                                className={styles.link}
                                aria-current={active ? "page" : undefined}
                                data-active={active}
                            >
                                <Image src={icon} alt="" width={22} height={22} />
                                <span>{label}</span>
                            </Link>
                        </li>
                    );
                })}
                <li>
                    <a href="mailto:contact@kadan.live" className={styles.link}>
                        <Image src={contactIcon} alt="" width={22} height={22} />
                        <span>Contact</span>
                    </a>
                </li>
            </ul>
            <div className={styles.socials}>
                {socials.map(({ href, label, icon }) => (
                    <a
                        key={href}
                        href={href}
                        className={styles.social}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                    >
                        <Image src={icon} alt="" width={16} height={16} />
                    </a>
                ))}
            </div>
        </nav>
    );
};
