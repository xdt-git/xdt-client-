"use client";

import { usePathname } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "src/widgets/global/header";
import ThemeToggle, { THEME_INIT_SCRIPT } from "src/shareds/Ui-Kit/theme-toggle";
import StyledComponentsRegistry from "src/shareds/lib/styled-components-registry";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"]
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"]
});

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();

    const isWelcomePage = pathname.replace(/\/$/, "") === "/welcome";

    return (
        <html lang='ru' suppressHydrationWarning>
            <head>
                <title>dabeiteec — Frontend developer</title>
                <meta
                    name='description'
                    content='Портфолио frontend-разработчика: интерфейсы на React и Next.js, проекты и контакты.'
                />
                <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
            </head>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <StyledComponentsRegistry>
                    {!isWelcomePage && <Header />}
                    {children}
                    <ThemeToggle />
                </StyledComponentsRegistry>
            </body>
        </html>
    );
}
