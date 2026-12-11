import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GridPattern } from "../components/GridPattern";
import { Navbar } from "../components/Navbar";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Scarlett Kadan | Home",
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={inter.variable}>
            <body>
                <div className="bg-grid" aria-hidden="true">
                    <GridPattern />
                </div>
                <div className="shell">
                    <Navbar />
                    <main>{children}</main>
                </div>
            </body>
        </html>
    );
}
