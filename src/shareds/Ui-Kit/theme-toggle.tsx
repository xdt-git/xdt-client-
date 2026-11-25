"use client";

import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { green, yellow } from "../Const/colors";

export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "xdt-theme";

/**
 * Runs before the page paints (inlined in <head>), so a saved light theme never flashes dark.
 * Without a saved choice the system preference decides.
 */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;

const readTheme = (): Theme =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark";

/** Round dark / light switch in the bottom left corner, on every page. */
const ThemeToggle: React.FC = () => {
    const [theme, setTheme] = useState<Theme>("dark");

    useEffect(() => setTheme(readTheme()), []);

    const toggle = () => {
        const next: Theme = theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
            // Private mode: the theme still changes for this visit.
        }
        setTheme(next);
    };

    return (
        <ToggleButton
            type='button'
            onClick={toggle}
            aria-label={theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"}
            title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
        >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </ToggleButton>
    );
};

const SunIcon = () => (
    <svg viewBox='0 0 24 24' width='22' height='22' fill='none' aria-hidden='true'>
        <circle cx='12' cy='12' r='4.5' stroke='currentColor' strokeWidth='2' />
        <path
            d='M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
        />
    </svg>
);

const MoonIcon = () => (
    <svg viewBox='0 0 24 24' width='22' height='22' fill='none' aria-hidden='true'>
        <path
            d='M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinejoin='round'
        />
    </svg>
);

/* ---------- СТИЛИ ---------- */
const ToggleButton = styled.button`
    position: fixed;
    left: clamp(12px, 2vw, 24px);
    bottom: clamp(12px, 2vw, 24px);
    z-index: 50;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text);
    cursor: pointer;
    backdrop-filter: blur(8px);
    transition:
        box-shadow 0.3s ease,
        transform 0.2s ease;

    &:hover {
        box-shadow:
            -2px 0 8px ${yellow},
            2px 0 8px ${green};
    }

    &:active {
        transform: scale(0.94);
    }
`;

export default ThemeToggle;
