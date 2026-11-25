"use client";

import React from "react";
import styled from "styled-components";
import { motion, easeOut } from "framer-motion";
import { NextPageButton, LinkButton } from "src/shareds/Ui-Kit/buttons";
import CodeSVG from "src/shareds/SVG/global/code";
import { Title } from "src/shareds/Ui-Kit/title";
import { BackgroundLines } from "src/shareds/Ui-Kit/background-lines";
import UserSVG from "src/shareds/SVG/user";
import GitHubSVG from "src/shareds/SVG/global/github";
import { useRouter } from "next/navigation";

const WelcomePage: React.FC = () => {
    const router = useRouter();

    const title = ["Welcome", "to", "my"];
    const gradientTitle = ["Portfolio", "Website"];

    const links = [
        {
            label: "GitHub",
            icon: <GitHubSVG />,
            href: "https://github.com/xdt-git"
        },
        {
            label: "Обо мне",
            icon: <UserSVG />,
            onClick: () => router.push("/home") // НАВИГАЦИЯ НА /home
        },
        {
            label: "Проекты",
            icon: <CodeSVG />,
            onClick: () => router.push("/projects") // НАВИГАЦИЯ НА /projects
        }
    ];

    const handleButtonClick = () => router.push("/home");

    return (
        <MainContainer>
            <BackgroundLines variant='welcome' />

            <MainContent
                as={motion.div}
                initial='hidden'
                animate='visible'
                variants={pageSequence}
            >
                {/* === 1. Линки (поочерёдно сверху вниз) === */}
                <LinksRow as={motion.div} variants={linksContainer}>
                    {links.map((link, idx) => (
                        <motion.div key={idx} variants={fadedLink}>
                            <LinkButton
                                label={link.label}
                                onClick={
                                    link.onClick ||
                                    (() => window.open(link.href, "_blank"))
                                }
                            >
                                {link.icon}
                            </LinkButton>
                        </motion.div>
                    ))}
                </LinksRow>

                {/* === 2. Welcome to my (в строку, поочерёдно слева направо) === */}
                <TextContainer>
                    <TitleRow as={motion.div} variants={textContainer}>
                        {title.map((word, idx) => (
                            <motion.div key={idx} variants={fadeFromLeft}>
                                <StyledTitle text={word} isGradient={false} />
                            </motion.div>
                        ))}
                    </TitleRow>

                    {/* === 3. Portfolio + Website (поочерёдно снизу вверх) === */}
                    <TitleRow as={motion.div} variants={portfolioContainer}>
                        <motion.div variants={fadeFromBottom}>
                            <Title text={gradientTitle[0]} isGradient />
                        </motion.div>
                        <motion.div variants={fadeFromBottomDelayed}>
                            <Title text={gradientTitle[1]} isGradient />
                        </motion.div>
                    </TitleRow>
                </TextContainer>

                {/* === 4. Кнопка (появляется последней, как есть) === */}
                <motion.div variants={fadeInButton}>
                    <NextPageButton
                        label='dabeiteec.app'
                        onClick={handleButtonClick}
                    />
                </motion.div>
            </MainContent>

        </MainContainer>
    );
};

/* ---------- АНИМАЦИИ ---------- */

// Главная последовательность: управляет порядком появления блоков
const pageSequence = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.3 // между блоками
        }
    }
};

// Линки: сверху вниз
const linksContainer = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
};

// Welcome to my: слева направо
const textContainer = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.25, delayChildren: 0.1 }
    }
};

// Portfolio / Website: снизу вверх
const portfolioContainer = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.2, delayChildren: 0.4 }
    }
};

// Анимации движений
const fadedLink = {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } }
};

const fadeFromLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: easeOut } }
};

const fadeFromBottom = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay: 0.45, ease: easeOut }
    }
};

const fadeFromBottomDelayed = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: easeOut, delay: 0.75 }
    }
};
//нижняя кнопка
const fadeInButton = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9, ease: easeOut, delay: 0.8 }
    }
};

/* ---------- СТИЛИ ---------- */

const MainContainer = styled.main`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    min-height: 100dvh;
    padding: 24px 16px;
    box-sizing: border-box;
    position: relative;
    overflow: hidden;
`;

const MainContent = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
`;

const StyledTitle = styled(Title)`
    margin: 0;
    display: inline-block;
`;

const TextContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: clamp(24px, 5vh, 50px);
`;

const LinksRow = styled.div`
    display: flex;
    gap: clamp(16px, 3vw, 40px);
    margin-bottom: clamp(16px, 3vh, 30px);
`;

// Words wrap onto the next line on narrow screens.
const TitleRow = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 clamp(8px, 1.5vw, 20px);
    margin-bottom: clamp(8px, 1.5vh, 20px);
`;

export default WelcomePage;
