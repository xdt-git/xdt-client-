import type { Metadata } from "next";

export const SITE_URL = "https://dabeiteec.app";
export const SITE_NAME = "dabeiteec";

/** Title and description of every page; the sitemap lists the same pages. */
export const PAGES = {
    welcome: {
        path: "/welcome/",
        title: "dabeiteec — портфолио frontend-разработчика",
        description:
            "Портфолио frontend-разработчика dabeiteec: интерфейсы на React, Next.js и TypeScript, проекты, навыки и контакты."
    },
    home: {
        path: "/home/",
        title: "Обо мне — frontend-разработчик dabeiteec",
        description:
            "Frontend-разработчик: создаю интерфейсы на React, Next.js и TypeScript, которые работают просто и выглядят стильно."
    },
    projects: {
        path: "/projects/",
        title: "Проекты и навыки — dabeiteec",
        description:
            "Проекты frontend-разработчика dabeiteec: NightReel — трекер фильмов, сериалов, аниме и дорам. Стек: React, TypeScript, Node.js, PostgreSQL."
    },
    contact: {
        path: "/contact/",
        title: "Контакты — dabeiteec",
        description:
            "Как связаться с frontend-разработчиком dabeiteec: Telegram, GitHub, Discord и Instagram, ссылки и QR-коды."
    }
} as const;

/** Search and link preview tags of one page. */
export const pageMetadata = (page: keyof typeof PAGES): Metadata => {
    const { path, title, description } = PAGES[page];
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "ru_RU",
            siteName: SITE_NAME,
            url: path,
            title,
            description,
            images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "dabeiteec — Frontend developer" }]
        },
        twitter: { card: "summary_large_image" }
    };
};

/** Who the site is about, for search engines (schema.org). */
export const PERSON_JSON_LD = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    url: SITE_URL,
    jobTitle: "Frontend developer",
    knowsAbout: ["React", "Next.js", "TypeScript", "Node.js"],
    sameAs: [
        "https://github.com/xdt-git",
        "https://t.me/xdt_programming",
        "https://www.instagram.com/about_tsx"
    ]
});
