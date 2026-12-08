import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "src/widgets/global/header";
import ThemeToggle from "src/shareds/Ui-Kit/theme-toggle";
import { THEME_INIT_SCRIPT } from "src/shareds/Const/theme";
import StyledComponentsRegistry from "src/shareds/lib/styled-components-registry";
import { PERSON_JSON_LD, SITE_URL } from "src/shareds/Const/seo";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"]
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"]
});

// Pages set their own title and description (src/shareds/Const/seo.ts).
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: "dabeiteec — Frontend developer"
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
        { media: "(prefers-color-scheme: light)", color: "#f3f5ee" }
    ]
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='ru' suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
                <script
                    type='application/ld+json'
                    dangerouslySetInnerHTML={{ __html: PERSON_JSON_LD }}
                />
            </head>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <StyledComponentsRegistry>
                    <Header />
                    {children}
                    <ThemeToggle />
                </StyledComponentsRegistry>
            </body>
        </html>
    );
}
