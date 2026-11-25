"use client";

import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

interface FitBoxProps {
    /** Size the content was designed at; it is scaled as a whole to the available width. */
    width: number;
    height: number;
    /** Never larger than the design size (the default) or allowed to grow. */
    maxScale?: number;
    className?: string;
    children: React.ReactNode;
}

/**
 * Keeps a hand-placed composition (illustration, diagram) intact on any screen:
 * the box takes the available width and scales its content proportionally.
 */
export const FitBox: React.FC<FitBoxProps> = ({
    width,
    height,
    maxScale = 1,
    className,
    children
}) => {
    const outer = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0);

    useEffect(() => {
        const element = outer.current;
        if (!element) return;
        const update = () => setScale(Math.min(maxScale, element.clientWidth / width));
        update();
        const observer = new ResizeObserver(update);
        observer.observe(element);
        return () => observer.disconnect();
    }, [width, maxScale]);

    return (
        <Outer ref={outer} className={className} style={{ maxWidth: width * maxScale }}>
            <Sizer style={{ aspectRatio: `${width} / ${height}` }}>
                {/* Hidden until measured, so the first paint never shows the unscaled content. */}
                <Inner
                    style={{
                        width,
                        height,
                        transform: `scale(${scale})`,
                        visibility: scale ? "visible" : "hidden"
                    }}
                >
                    {children}
                </Inner>
            </Sizer>
        </Outer>
    );
};

const Outer = styled.div`
    width: 100%;
`;

const Sizer = styled.div`
    position: relative;
    width: 100%;
`;

const Inner = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    transform-origin: top left;
`;
