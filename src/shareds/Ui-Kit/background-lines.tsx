"use client";

import React, { useId } from "react";
import styled from "styled-components";

/** Theme colors of the lines (globals.css): pale neon on dark, deeper tones on light. */
const yellow = "var(--line-yellow)";
const green = "var(--line-green)";

/**
 * Soft neon lines behind every page, drawn in one 1920×1080 frame that stretches to
 * the screen, so they keep their place in the corners on any size.
 */

type Stop = [offset: number, color: string];

interface LineSpec {
    /** Curve in its own coordinates (as drawn in the design). */
    d: string;
    /** Where the curve sits in the 1920×1080 frame. */
    transform?: string;
    width: number;
    blur: number;
    opacity?: number;
    /** Gradient along the line, in the curve's own coordinates. */
    gradient: { x1: number; y1: number; x2: number; y2: number; stops: Stop[] };
}

const YELLOW_TO_GREEN: Stop[] = [
    [0, yellow],
    [1, green]
];

const LINES = {
    welcome: [
        {
            // Wide wave across the top.
            d: "M1989.47 243.466C1989.47 243.466 1774 249.081 1542.36 133.562C1310.73 18.0419 1057.59 102.937 907.151 214.537C756.712 326.136 609.204 352.967 426.121 351.407C243.038 349.846 0.762781 206.811 0.762781 206.811",
            transform: "translate(960 0) scale(1.38 1.2) translate(-960 0)",
            width: 51,
            blur: 82,
            gradient: { x1: 1985, y1: 242, x2: 61, y2: 549, stops: YELLOW_TO_GREEN }
        },
        {
            // Curl rising from the bottom right.
            d: "M200.03 827.002C200.03 827.002 291.672 766.829 287.173 603.803C282.674 440.777 456.689 433.43 611.925 478.533C767.161 523.635 849.378 501.039 921.878 444.789C994.377 388.539 970.851 200.056 970.851 200.056",
            transform: "translate(1160 286)",
            width: 40,
            blur: 82,
            gradient: { x1: 200, y1: 824, x2: 929, y2: 159, stops: YELLOW_TO_GREEN }
        }
    ],
    home: [
        {
            // Thick faded band down the left edge.
            d: "M285.029 1080.19C285.029 1080.19 287.756 961.872 416.19 859.807C544.624 757.741 466.989 602.557 357.72 497.691C248.45 392.826 226.585 307.077 235.44 207.853C244.295 108.63 401.558 6.46716 401.558 6.46716",
            width: 263,
            blur: 192,
            opacity: 0.4,
            gradient: { x1: 287, y1: 1078, x2: 410, y2: 11, stops: YELLOW_TO_GREEN }
        },
        {
            // Line from the bottom right corner.
            d: "M263.303 925.807C263.303 925.807 352.013 861.391 339.853 698.757C327.692 536.122 501.169 520.601 658.355 558.353C815.54 596.105 896.603 569.668 966.377 510.07C1036.15 450.473 1003.79 263.306 1003.79 263.306",
            transform: "translate(1285 260)",
            width: 71,
            blur: 114,
            gradient: { x1: 263, y1: 923, x2: 960, y2: 224, stops: YELLOW_TO_GREEN }
        }
    ],
    projects: [
        {
            d: "M-148.077 491.922C-148.077 491.922 -38.6629 438.542 46.7153 319.591C132.093 200.641 281.402 177.588 386.354 194.857C491.307 212.127 572.307 187.227 663.594 138.664C754.882 90.1014 838.291 -45.5617 838.291 -45.5617",
            width: 30,
            blur: 100,
            gradient: {
                x1: 170,
                y1: 310,
                x2: 608,
                y2: 241,
                stops: [
                    [0, green],
                    [0.12, green],
                    [0.2, yellow],
                    [1, yellow]
                ]
            }
        },
        {
            d: "M232.001 1199.01C232.001 1199.01 367.956 1086.78 300.809 816.747C233.662 546.714 595.644 587.349 814.641 565.064C1033.64 542.778 1172.23 520.42 1276.64 417.279C1381.04 314.138 1331.53 54.4453 1331.53 54.4453",
            transform: "translate(344 5)",
            width: 40,
            blur: 100,
            gradient: {
                x1: 567,
                y1: 810,
                x2: 1015,
                y2: 318,
                stops: [
                    [0, green],
                    [0.2, yellow],
                    [1, yellow]
                ]
            }
        },
        {
            d: "M1458.41 238.506C1458.41 238.506 1316.79 323.087 1284.34 551.045C1251.89 779.003 1008.35 790.1 803.347 727.763C598.348 665.426 478.742 697.414 364.647 776.418C250.553 855.423 238.501 1118.89 238.501 1118.89",
            transform: "translate(938 176)",
            width: 30,
            blur: 100,
            gradient: {
                x1: 1074,
                y1: 540,
                x2: 536,
                y2: 866,
                stops: [
                    [0, yellow],
                    [0.5, yellow],
                    [0.82, green],
                    [1, green]
                ]
            }
        }
    ]
} satisfies Record<string, LineSpec[]>;

export type BackgroundVariant = keyof typeof LINES;

export const BackgroundLines: React.FC<{ variant: BackgroundVariant }> = ({ variant }) => {
    const id = useId().replace(/:/g, "");

    return (
        <Frame viewBox='0 0 1920 1080' preserveAspectRatio='none' aria-hidden='true'>
            {LINES[variant].map((line: LineSpec, index) => {
                const gradientId = `${id}-g${index}`;
                const filterId = `${id}-f${index}`;
                const { x1, y1, x2, y2, stops } = line.gradient;
                return (
                    <g key={index}>
                        <defs>
                            <linearGradient
                                id={gradientId}
                                gradientUnits='userSpaceOnUse'
                                x1={x1}
                                y1={y1}
                                x2={x2}
                                y2={y2}
                            >
                                {stops.map(([offset, color]) => (
                                    <stop key={offset} offset={offset} style={{ stopColor: color }} />
                                ))}
                            </linearGradient>
                            {/* A region far wider than the frame, so the blur is never cut off. */}
                            <filter
                                id={filterId}
                                filterUnits='userSpaceOnUse'
                                x='-2000'
                                y='-2000'
                                width='6000'
                                height='5000'
                            >
                                <feGaussianBlur stdDeviation={line.blur} />
                            </filter>
                        </defs>
                        <path
                            d={line.d}
                            transform={line.transform}
                            stroke={`url(#${gradientId})`}
                            strokeWidth={line.width}
                            strokeOpacity={line.opacity ?? 1}
                            style={{ opacity: "var(--line-glow-opacity)" }}
                            strokeLinecap='round'
                            fill='none'
                            filter={`url(#${filterId})`}
                        />
                        {/* Thin crisp line along the glow; its strength comes from the theme. */}
                        <path
                            d={line.d}
                            transform={line.transform}
                            stroke={`url(#${gradientId})`}
                            strokeWidth={6}
                            strokeLinecap='round'
                            fill='none'
                            style={{ opacity: "var(--line-core-opacity)" }}
                        />
                    </g>
                );
            })}
        </Frame>
    );
};

const Frame = styled.svg`
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    z-index: 0;
    pointer-events: none;
`;
