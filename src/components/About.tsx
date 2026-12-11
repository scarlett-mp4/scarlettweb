import styles from "./About.module.css";

const BIRTHDAY = new Date("2004-05-17");

const skills = [
    "Javascript",
    "HTML + CSS",
    "React",
    "Java",
    "Python",
    "C#",
    "MySQL",
];

const ones = [
    "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
    "seventeen", "eighteen", "nineteen",
];
const tens = ["", "", "twenty", "thirty", "forty", "fifty"];

function ageInWords(birthday: Date, today = new Date()): string {
    let age = today.getFullYear() - birthday.getFullYear();
    const beforeBirthday =
        today.getMonth() < birthday.getMonth() ||
        (today.getMonth() === birthday.getMonth() &&
            today.getDate() < birthday.getDate());
    if (beforeBirthday) age--;

    let words: string;
    if (age < 20) words = ones[age];
    else if (age < 60) {
        words = tens[Math.floor(age / 10)] + (age % 10 ? `-${ones[age % 10]}` : "");
    } else {
        return `${age}-year-old`;
    }
    return `${words}-year-old`;
}

export const About: React.FC = () => {
    return (
        <section className={styles.about}>
            <div className={styles.divider} />
            <div className={styles.content}>
                <span className={styles.emoji} aria-hidden="true">✏</span>
                <div className={styles.text}>
                    <h2 className={styles.title}>About</h2>
                    <div className={styles.description}>
                        <p>
                            Hello, my name is <strong>Scarlett</strong>. I&apos;m a{" "}
                            {/* Age depends on the current date, so the client value wins over the prerendered one. */}
                            <span suppressHydrationWarning>
                                {ageInWords(BIRTHDAY)}
                            </span>{" "}
                            developer from <strong>New York State</strong>. I&apos;m
                            currently in my fourth year of college, working towards
                            earning a Bachelor&apos;s Degree in{" "}
                            <strong>Computer Science</strong>.
                        </p>
                        <p>
                            <strong>
                                Here are some of the languages and technologies
                                I&apos;ve worked with:
                            </strong>
                        </p>
                        <ul className={styles.skills}>
                            {skills.map((skill) => (
                                <li key={skill}>{skill}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <div className={styles.divider} />
        </section>
    );
};
