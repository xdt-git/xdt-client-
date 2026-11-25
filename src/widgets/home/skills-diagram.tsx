"use client";

import React, { useId } from "react";
import styled from "styled-components";
import { greenOpasity, white } from "src/shareds/Const/colors";
import { FitBox } from "src/shareds/Ui-Kit/fit-box";

/** Design size of the diagram; FitBox scales it to the column width. */
const WIDTH = 820;
const HEIGHT = 330;
const CHIP = { width: 200, height: 72 };

const CHIPS = [
    { label: "TypeScript", x: 0, y: 80 },
    { label: "React", x: 190, y: 160 },
    { label: "NextJs", x: 420, y: 230 },
    { label: "Python", x: 610, y: 150 }
];

/**
 * Hand-drawn style arrows between the chips: [start, control 1, control 2, end].
 * Each ends with an arrowhead on top of the chip it points to.
 */
const ARROWS = [
    // React → TypeScript: up from React, over to the left, down onto TypeScript.
    "M 250 158 C 250 70, 150 20, 95 74",
    // Python → React: a wide arc over the middle.
    "M 700 146 C 690 40, 400 -10, 310 152",
    // React → NextJs: from React's right, up and down onto NextJs.
    "M 345 158 C 365 95, 500 95, 515 224"
];

export const SkillsDiagram: React.FC<{ className?: string }> = ({ className }) => {
    const markerId = `arrow-${useId().replace(/:/g, "")}`;

    return (
        <FitBox width={WIDTH} height={HEIGHT} className={className}>
            <Arrows viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width={WIDTH} height={HEIGHT}>
                <defs>
                    <marker
                        id={markerId}
                        viewBox='0 0 12 12'
                        refX='6'
                        refY='6'
                        markerWidth='12'
                        markerHeight='12'
                        orient='auto-start-reverse'
                        markerUnits='userSpaceOnUse'
                    >
                        <path
                            d='M 1 1 L 6 6 L 1 11'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='2.4'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                    </marker>
                </defs>
                {ARROWS.map(d => (
                    <path
                        key={d}
                        d={d}
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='3'
                        strokeLinecap='round'
                        markerEnd={`url(#${markerId})`}
                    />
                ))}
            </Arrows>
            {CHIPS.map(chip => (
                <Chip key={chip.label} style={{ left: chip.x, top: chip.y }}>
                    {chip.label}
                </Chip>
            ))}
        </FitBox>
    );
};

const Arrows = styled.svg`
    position: absolute;
    color: ${white};
    inset: 0;
    overflow: visible;
`;

const Chip = styled.div`
    position: absolute;
    width: ${CHIP.width}px;
    height: ${CHIP.height}px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background-color: ${greenOpasity};
    color: ${white};
    font-size: 30px;
    z-index: 1;
`;
