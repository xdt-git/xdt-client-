"use client";

import React, { useState } from "react";
import { AnimatePresence, easeOut, motion } from "framer-motion";
import styled from "styled-components";
import { currentWhite, green, yellow } from "src/shareds/Const/colors";
import { Title } from "src/shareds/Ui-Kit/title";
import { BackgroundLines } from "src/shareds/Ui-Kit/background-lines";
import HtmlIcon from "src/shareds/SVG/skills/html-icon";
import CssIcon from "src/shareds/SVG/skills/css-icon";
import JsIcon from "src/shareds/SVG/skills/js-icon";
import ScssIcon from "src/shareds/SVG/skills/scss-icon";
import StyledComponentsIcon from "src/shareds/SVG/skills/styled-components-icon";
import BootstrapIcon from "src/shareds/SVG/skills/bootstrap-icon";
import TailwindIcon from "src/shareds/SVG/skills/tailwind-icon";
import TsIcon from "src/shareds/SVG/skills/ts-icon";
import ReactIcon from "src/shareds/SVG/skills/react-icon";
import ReactNativeIcon from "src/shareds/SVG/skills/react-native-icon";
import ElectronIcon from "src/shareds/SVG/skills/electron-icon";
import NextJsIcon from "src/shareds/SVG/skills/next-js-icon";
import GitIcon from "src/shareds/SVG/skills/git-icon";
import NodeIcon from "src/shareds/SVG/skills/node-icon";
import ExpressJsIcon from "src/shareds/SVG/skills/express-js-icon";
import NestIcon from "src/shareds/SVG/skills/nest-icon";
import DockerIcon from "src/shareds/SVG/skills/docker-icon";
import FigmaIcon from "src/shareds/SVG/skills/figma-icon";
import ViteIcon from "src/shareds/SVG/skills/vite-icon";
import WebpackIcon from "src/shareds/SVG/skills/webpack-icon";

type SkillIcon = typeof HtmlIcon;

type SkillGroup =
    | "Языки"
    | "Frontend"
    | "Стилизация"
    | "Сборщики"
    | "Backend"
    | "Инструменты";

type Tab = "projects" | "skills";

const TABS: { id: Tab; label: string }[] = [
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" }
];

const projects = [
    {
        id: 1,
        title: "NightReel",
        tagline: "Трекер фильмов, сериалов, аниме и дорам",
        description:
            "Библиотека со статусами и оценками, каталог из TMDB с рейтингами IMDb и Шикимори, случайный выбор по категориям, лента друзей, лайки, комментарии и уведомления. Вход по почте или через Google.",
        stack: ["React", "TypeScript", "TanStack Query", "Node.js", "Express", "PostgreSQL", "Docker"],
        preview: "/images/nightreel-preview.webp",
        link: "https://nightreel.app"
    }
];

/** The skills themselves are unchanged; each now names its group. */
const skills: { id: number; name: string; icon: SkillIcon; group: SkillGroup }[] = [
    { id: 1, name: "HTML5", icon: HtmlIcon, group: "Языки" },
    { id: 2, name: "CSS3", icon: CssIcon, group: "Языки" },
    { id: 3, name: "JavaScript", icon: JsIcon, group: "Языки" },
    { id: 4, name: "TypeScript", icon: TsIcon, group: "Языки" },
    { id: 5, name: "SCSS/SASS", icon: ScssIcon, group: "Стилизация" },
    { id: 6, name: "Styled Components", icon: StyledComponentsIcon, group: "Стилизация" },
    { id: 7, name: "Bootstrap", icon: BootstrapIcon, group: "Стилизация" },
    { id: 8, name: "Tailwind CSS", icon: TailwindIcon, group: "Стилизация" },
    { id: 9, name: "React", icon: ReactIcon, group: "Frontend" },
    { id: 10, name: "React Native", icon: ReactNativeIcon, group: "Frontend" },
    { id: 11, name: "Electron", icon: ElectronIcon, group: "Frontend" },
    { id: 12, name: "Next.js", icon: NextJsIcon, group: "Frontend" },
    { id: 13, name: "Vite", icon: ViteIcon, group: "Сборщики" },
    { id: 14, name: "Webpack", icon: WebpackIcon, group: "Сборщики" },
    { id: 15, name: "Node.js", icon: NodeIcon, group: "Backend" },
    { id: 16, name: "Express", icon: ExpressJsIcon, group: "Backend" },
    { id: 17, name: "NestJS", icon: NestIcon, group: "Backend" },
    { id: 18, name: "Git", icon: GitIcon, group: "Инструменты" },
    { id: 19, name: "Docker", icon: DockerIcon, group: "Инструменты" },
    { id: 20, name: "Figma", icon: FigmaIcon, group: "Инструменты" }
];

const GROUPS: SkillGroup[] = ["Языки", "Frontend", "Стилизация", "Сборщики", "Backend", "Инструменты"];

const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: (index: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, delay: index * 0.04, ease: easeOut }
    })
};

const ProjectPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>("projects");

    return (
        <PageContainer>
            <BackgroundLines variant='projects' />

            <Intro>
                <Title text={activeTab === "projects" ? "Projects" : "Skills"} isGradient />
                <Lead>
                    {activeTab === "projects"
                        ? "Сайты и приложения, которые я довёл до продакшена."
                        : "Технологии, с которыми работаю каждый день."}
                </Lead>
            </Intro>

            {/* Переключатель с подсветкой, которая переезжает между вкладками */}
            <TabsContainer role='tablist' aria-label='Раздел'>
                {TABS.map(tab => (
                    <Tab
                        key={tab.id}
                        role='tab'
                        aria-selected={activeTab === tab.id}
                        $active={activeTab === tab.id}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {activeTab === tab.id && (
                            <TabHighlight layoutId='tab-highlight' transition={{ duration: 0.3 }} />
                        )}
                        <TabLabel>{tab.label}</TabLabel>
                    </Tab>
                ))}
            </TabsContainer>

            <ContentContainer>
                <AnimatePresence mode='wait'>
                    {activeTab === "projects" ? (
                        <motion.div
                            key='projects'
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <ProjectsList>
                                {projects.map(project => (
                                    <ProjectCard key={project.id}>
                                        <PreviewLink
                                            href={project.link}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            tabIndex={-1}
                                            aria-hidden='true'
                                        >
                                            <img
                                                src={project.preview}
                                                alt=''
                                                width={960}
                                                height={480}
                                                loading='lazy'
                                            />
                                        </PreviewLink>
                                        <ProjectContent>
                                            <ProjectTitle>{project.title}</ProjectTitle>
                                            <ProjectTagline>{project.tagline}</ProjectTagline>
                                            <ProjectDescription>
                                                {project.description}
                                            </ProjectDescription>
                                            <TechStack>
                                                {project.stack.map(tech => (
                                                    <TechTag key={tech}>{tech}</TechTag>
                                                ))}
                                            </TechStack>
                                            <ProjectLink
                                                href={project.link}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                            >
                                                Открыть сайт →
                                            </ProjectLink>
                                        </ProjectContent>
                                    </ProjectCard>
                                ))}
                            </ProjectsList>
                        </motion.div>
                    ) : (
                        <motion.div
                            key='skills'
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <SkillGroups>
                                {GROUPS.map(group => (
                                    <SkillSection key={group}>
                                        <GroupTitle>{group}</GroupTitle>
                                        <SkillsGrid>
                                            {skills
                                                .filter(skill => skill.group === group)
                                                .map((skill, index) => (
                                                    <SkillCard
                                                        key={skill.id}
                                                        custom={index}
                                                        initial='hidden'
                                                        animate='visible'
                                                        variants={fadeUp}
                                                    >
                                                        <SkillIconBox>
                                                            {React.createElement(skill.icon, {
                                                                width: "40px",
                                                                height: "40px"
                                                            })}
                                                        </SkillIconBox>
                                                        <SkillName>{skill.name}</SkillName>
                                                    </SkillCard>
                                                ))}
                                        </SkillsGrid>
                                    </SkillSection>
                                ))}
                            </SkillGroups>
                        </motion.div>
                    )}
                </AnimatePresence>
            </ContentContainer>
        </PageContainer>
    );
};

/* ---------- СТИЛИ ---------- */
const PageContainer = styled.div`
    position: relative;
    min-height: 100vh;
    padding: clamp(16px, 3vw, 40px) clamp(16px, 6vw, 120px) 80px;
    box-sizing: border-box;
    color: ${currentWhite};
    overflow-x: hidden;
`;

const Intro = styled.header`
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: clamp(16px, 4vw, 48px);
`;

const Lead = styled.p`
    margin: 0;
    max-width: 640px;
    font-size: clamp(16px, 1.5vw, 20px);
    line-height: 1.5;
    opacity: 0.75;
`;

const TabsContainer = styled.div`
    position: relative;
    z-index: 1;
    display: inline-flex;
    gap: 4px;
    margin-top: clamp(20px, 3vw, 32px);
    padding: 4px;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    background: var(--color-surface);
    backdrop-filter: blur(10px);
`;

const Tab = styled.button<{ $active: boolean }>`
    position: relative;
    padding: 10px clamp(18px, 3vw, 32px);
    border: none;
    border-radius: 999px;
    background: transparent;
    color: ${({ $active }) => ($active ? "var(--color-on-accent)" : currentWhite)};
    font-size: clamp(16px, 1.4vw, 18px);
    font-weight: 600;
    cursor: pointer;
    transition: color 0.3s ease;
`;

// Gradient pill under the active tab; framer-motion slides it between tabs.
const TabHighlight = styled(motion.span)`
    position: absolute;
    inset: 0;
    border-radius: 999px;
    background: linear-gradient(90deg, ${green}, ${yellow});
`;

const TabLabel = styled.span`
    position: relative;
`;

const ContentContainer = styled.div`
    position: relative;
    z-index: 1;
    margin-top: clamp(24px, 4vw, 48px);
`;

const ProjectsList = styled.div`
    display: flex;
    flex-direction: column;
    gap: clamp(20px, 3vw, 32px);
`;

// Preview on the left, text on the right; stacked on narrow screens.
const ProjectCard = styled.article`
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: 24px;
    background: var(--color-surface);
    backdrop-filter: blur(12px);
    transition:
        transform 0.3s ease,
        box-shadow 0.3s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 20px 50px var(--color-card-shadow);
    }

    @media (max-width: 900px) {
        grid-template-columns: minmax(0, 1fr);
    }
`;

const PreviewLink = styled.a`
    display: block;
    overflow: hidden;

    img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top left;
        transition: transform 0.6s ease;
    }

    ${ProjectCard}:hover & img {
        transform: scale(1.04);
    }
`;

const ProjectContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: clamp(20px, 3vw, 40px);
`;

const ProjectTitle = styled.h2`
    margin: 0;
    font-size: clamp(28px, 3vw, 40px);
    background: linear-gradient(90deg, ${green}, ${yellow});
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
`;

const ProjectTagline = styled.p`
    margin: 0;
    font-size: clamp(16px, 1.4vw, 19px);
    font-weight: 600;
`;

const ProjectDescription = styled.p`
    margin: 0;
    font-size: 16px;
    line-height: 1.6;
    opacity: 0.75;
`;

const TechStack = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 4px 0 8px;
    padding: 0;
    list-style: none;
`;

const TechTag = styled.li`
    padding: 5px 12px;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    font-size: 13px;
`;

const ProjectLink = styled.a`
    align-self: flex-start;
    padding: 12px 22px;
    border-radius: 12px;
    background: linear-gradient(90deg, ${green}, ${yellow});
    color: var(--color-on-accent);
    font-weight: 700;
    text-decoration: none;
    transition:
        transform 0.2s ease,
        filter 0.2s ease;

    &:hover {
        transform: translateY(-2px);
        filter: brightness(1.05);
    }
`;

const SkillGroups = styled.div`
    display: flex;
    flex-direction: column;
    gap: clamp(24px, 3vw, 36px);
`;

const SkillSection = styled.section`
    display: flex;
    flex-direction: column;
    gap: 14px;
`;

const GroupTitle = styled.h2`
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    opacity: 0.6;
`;

const SkillsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(160px, 42vw), 1fr));
    gap: clamp(10px, 1.5vw, 16px);
`;

// Glass tile; on hover the green-yellow edge lights up.
const SkillCard = styled(motion.div)`
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    border: 1px solid var(--color-border);
    border-radius: 16px;
    background: var(--color-surface);
    backdrop-filter: blur(10px);
    transition:
        transform 0.25s ease,
        box-shadow 0.25s ease;

    &::after {
        content: "";
        position: absolute;
        inset: -1px;
        border-radius: 16px;
        padding: 1px;
        background: linear-gradient(90deg, ${green}, ${yellow});
        -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        opacity: 0;
        transition: opacity 0.25s ease;
        pointer-events: none;
    }

    &:hover {
        transform: translateY(-3px);
        box-shadow: 0 12px 30px var(--color-card-shadow);

        &::after {
            opacity: 1;
        }
    }
`;

const SkillIconBox = styled.div`
    flex: 0 0 40px;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
        width: 100%;
        height: 100%;
    }
`;

const SkillName = styled.span`
    font-size: 15px;
    font-weight: 600;
    line-height: 1.2;
`;

export default ProjectPage;
