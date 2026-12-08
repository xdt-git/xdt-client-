"use client";

import React from "react";
import Link from "next/link";
import styled from "styled-components";
import {
    yellowGradient,
    yellow,
    white,
    greenGradient,
    green
} from "../Const/colors";

interface ButtonProps {
    label: string;
    href: string;
}
interface LinkButtonProps {
    children: React.ReactNode;
    /** What the icon button does, for screen readers (it has no visible text). */
    label: string;
    /** A page of the site, or another site (opens in a new tab). */
    href: string;
}
const OuterGlow = styled.div<{ $isLink?: boolean }>`
    position: absolute;
    width: 100%;
    height: 100%;
    transition: all 0.3s ease;

    box-shadow:
        -3px 0 7px ${yellowGradient},
        3px 0 7px ${greenGradient},
        0 -3px 7px ${greenGradient},
        0 3px 7px ${yellowGradient};
    filter: blur(2px);
    border-radius: ${({ $isLink }) => ($isLink ? "100px" : "12px")};
    z-index: 1;
`;

const InnerGlow = styled.div<{ $isLink?: boolean }>`
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: ${({ $isLink }) => ($isLink ? "100px" : "12px")};
    box-shadow:
        inset -3px 0 7px ${greenGradient},
        inset 3px 0 7px ${yellowGradient},
        inset 0 -3px 7px ${yellowGradient},
        inset 0 3px 7px ${greenGradient};
    filter: blur(1px);
    background: transparent;
    z-index: -1;
    pointer-events: none;
    transition: all 0.3s ease;
`;

const ButtonContainer = styled.div<{ $isLink?: boolean }>`
    position: relative;
    display: inline-flex;
    justify-content: center;
    align-items: center;

    width: ${({ $isLink }) =>
        $isLink ? "clamp(56px, 6vw, 95px)" : "clamp(240px, 24vw, 400px)"};
    height: ${({ $isLink }) =>
        $isLink ? "clamp(56px, 6vw, 95px)" : "clamp(56px, 5.5vw, 80px)"};

    /* Icons inside round link buttons follow the button size. */
    svg {
        width: 78%;
        height: 78%;
    }

    &:hover ${OuterGlow} {
        box-shadow:
            -3px 0 8px ${yellowGradient},
            3px 0 8px ${greenGradient},
            0 -3px 8px ${greenGradient},
            0 3px 8px ${yellowGradient};
        filter: blur(2px);
    }

    &:hover ${InnerGlow} {
        box-shadow:
            inset -3px 0 8px ${greenGradient},
            inset 3px 0 8px ${yellowGradient},
            inset 0 -3px 8px ${yellowGradient},
            inset 0 3px 8px ${greenGradient};
        filter: blur(1px);
    }
`;

const StyledButton = styled(Link)<{ $isLink?: boolean }>`
    position: absolute;
    margin: 0;
    padding: 1px 6px;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    flex: 1;
    justify-content: center;
    align-items: center;
    background: transparent;
    border: none;
    color: ${white};
    text-decoration: none;
    cursor: pointer;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.3s ease;

    font-size: clamp(22px, 2.4vw, 40px);
    font-weight: 400;
    border-radius: ${({ $isLink }) => ($isLink ? "100px" : "12px")};
`;

const ButtonText = styled.span`
    position: relative;
    z-index: 3;
    text-shadow: 0 0 10px rgb(255, 255, 255);
`;

export const NextPageButton: React.FC<ButtonProps> = ({ label, href }) => {
    return (
        <ButtonContainer>
            <OuterGlow />
            <StyledButton href={href}>
                <InnerGlow />
                <ButtonText>{label}</ButtonText>
            </StyledButton>
        </ButtonContainer>
    );
};

export const LinkButton: React.FC<LinkButtonProps> = ({ children, label, href }) => {
    const isExternal = href.startsWith("http");

    return (
        <ButtonContainer $isLink={true}>
            <OuterGlow $isLink={true} />
            <StyledButton
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                $isLink={true}
                aria-label={label}
                title={label}
            >
                <InnerGlow $isLink={true} />
                {children}
            </StyledButton>
        </ButtonContainer>
    );
};
