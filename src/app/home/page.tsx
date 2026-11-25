"use client";

import React from "react";
import styled from "styled-components";
import { Title } from "src/shareds/Ui-Kit/title";
import { LinkButton } from "src/shareds/Ui-Kit/buttons";
import { BackgroundLines } from "src/shareds/Ui-Kit/background-lines";
import { FitBox } from "src/shareds/Ui-Kit/fit-box";
import GitHubSVG from "src/shareds/SVG/global/github";
import LinkedIn from "src/shareds/SVG/global/linked-in";
import Telegram from "src/shareds/SVG/global/telegram";
import RightAnimation from "src/widgets/home/animation";
import { SkillsDiagram } from "src/widgets/home/skills-diagram";

const LINKS = [
    { label: "GitHub", icon: GitHubSVG, href: "https://github.com/xdt-git" },
    { label: "LinkedIn", icon: LinkedIn, href: "https://example.com/user" },
    { label: "Telegram", icon: Telegram, href: "https://t.me/xdt_programming" }
];

/**
 * The illustration (computer, phone, gears) is laid out in a 720×520 frame, but its
 * drawing spans about 580×463 starting left of the frame. The box hugs the drawing and
 * the frame is shifted so the drawing sits centered in it; the box then scales as a whole.
 */
const ILLUSTRATION = { width: 600, height: 500 };
const FRAME = { width: 720, height: 520, left: 75, top: -13 };

const HomePage: React.FC = () => (
    <MainContainer>
        <BackgroundLines variant='home' />
        <MainContent>
            <LeftContainer>
                <Title text='Frontend' isGradient />
                <Subtitle>developer</Subtitle>
                <MainText>Создаю интерфейсы, которые работают просто и выглядят стильно.</MainText>
                <SkillsDiagram />
            </LeftContainer>

            <RightContainer>
                <FitBox width={ILLUSTRATION.width} height={ILLUSTRATION.height}>
                    <IllustrationFrame>
                        <RightAnimation />
                    </IllustrationFrame>
                </FitBox>
            </RightContainer>
        </MainContent>

        <Footer>
            {LINKS.map(({ label, icon: Icon, href }) => (
                <LinkButton key={label} label={label} onClick={() => window.open(href, "_blank")}>
                    <Icon aria-label={label} />
                </LinkButton>
            ))}
        </Footer>
    </MainContainer>
);

/* ---------- СТИЛИ ---------- */
const MainContainer = styled.main`
    position: relative;
    min-height: calc(100dvh - 60px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: clamp(24px, 4vh, 48px);
    padding: clamp(16px, 3vw, 40px) clamp(16px, 5vw, 100px);
    box-sizing: border-box;
    overflow: hidden;
`;

// Text and diagram on the left, illustration on the right; one column on narrow screens.
const MainContent = styled.div`
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(24px, 4vw, 80px);

    @media (max-width: 1024px) {
        grid-template-columns: minmax(0, 1fr);
    }
`;

const LeftContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: clamp(8px, 1.5vh, 16px);
    min-width: 0;
`;

const Subtitle = styled.div`
    font-size: clamp(32px, 4.4vw, 64px);
    line-height: 1.1;
`;

const MainText = styled.p`
    margin: clamp(8px, 2vh, 24px) 0 clamp(24px, 5vh, 56px);
    max-width: 860px;
    font-size: clamp(18px, 2.2vw, 40px);
    line-height: 1.3;
`;

const RightContainer = styled.div`
    display: flex;
    justify-content: center;
    min-width: 0;

    @media (max-width: 1024px) {
        max-width: 560px;
        width: 100%;
        margin: 0 auto;
    }
`;

const IllustrationFrame = styled.div`
    position: absolute;
    left: ${FRAME.left}px;
    top: ${FRAME.top}px;
    width: ${FRAME.width}px;
    height: ${FRAME.height}px;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const Footer = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    gap: clamp(20px, 3vw, 50px);
`;

export default HomePage;
