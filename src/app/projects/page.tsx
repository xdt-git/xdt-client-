"use client";

import React, { useState } from "react";
import styled from "styled-components";
import { currentWhite } from "src/shareds/Const/colors";
import { BackgroundLines } from "src/shareds/Ui-Kit/background-lines";
import HtmlIcon from "src/shareds/SVG/skills/html-icon";
// Импорты SVG иконок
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

const tabs = ["project", "skills"];

const projects = [
    {
        id: 1,
        title: "NightReel",
        description:
            "Трекер фильмов, сериалов, аниме и дорам: библиотека со статусами и оценками, каталог из TMDB с рейтингами IMDb и Шикимори, лента друзей, лайки, комментарии и уведомления.",
        stack: ["React", "TypeScript", "TanStack Query", "Node.js", "Express", "PostgreSQL", "Docker"],
        link: "https://nightreel.app"
    }
];

const mockSkills = [
    // Базовые технологии
    { id: 1, name: "HTML5", icon: HtmlIcon },
    { id: 2, name: "CSS3", icon: CssIcon },
    { id: 3, name: "JavaScript", icon: JsIcon },
    //Языки
    { id: 4, name: "TypeScript", icon: TsIcon },
    //Стили
    { id: 5, name: "SCSS/SASS", icon: ScssIcon },
    { id: 6, name: "Styled Components", icon: StyledComponentsIcon },
    { id: 7, name: "Bootstrap", icon: BootstrapIcon },
    { id: 8, name: "Tailwind CSS", icon: TailwindIcon },
    //Фронтенд
    { id: 9, name: "React", icon: ReactIcon },
    { id: 10, name: "React Native", icon: ReactNativeIcon },
    { id: 11, name: "Electron", icon: ElectronIcon },
    { id: 12, name: "Next.js", icon: NextJsIcon },
    //Сборщики
    { id: 13, name: "Vite", icon: ViteIcon },
    { id: 14, name: "Webpack", icon: WebpackIcon },
    // Бэкенд
    { id: 15, name: "Node.js", icon: NodeIcon },
    { id: 16, name: "Express", icon: ExpressJsIcon },
    { id: 17, name: "NestJS", icon: NestIcon },
    // Инструменты
    { id: 18, name: "Git", icon: GitIcon },
    { id: 19, name: "Docker", icon: DockerIcon },
    { id: 20, name: "Figma", icon: FigmaIcon }
];

const ProjectPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<"projects" | "skills">(
        "projects"
    );

    return (
        <PageContainer>
            <BackgroundLines variant='projects' />

            {/* Верхняя плашка с табами */}
            <TabsContainer>
                <Tab
                    $active={activeTab === "projects"}
                    onClick={() => setActiveTab("projects")}
                >
                    {tabs[0]}
                </Tab>
                <Tab
                    $active={activeTab === "skills"}
                    onClick={() => setActiveTab("skills")}
                >
                    {tabs[1]}
                </Tab>
            </TabsContainer>

            {/* Контент в зависимости от активного таба */}
            <ContentContainer>
                {activeTab === "projects" ? (
                    <ProjectsGrid>
                        {projects.map(project => (
                            <ProjectCard key={project.id}>
                                <ProjectContent>
                                    <ProjectTitle>{project.title}</ProjectTitle>
                                    <ProjectDescription>{project.description}</ProjectDescription>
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
                                        Открыть сайт
                                    </ProjectLink>
                                </ProjectContent>
                            </ProjectCard>
                        ))}
                    </ProjectsGrid>
                ) : (
                    <SkillsGrid>
                        {mockSkills.map(skill => (
                            <SkillCard key={skill.id}>
                                <SkillIcon>
                                    {React.createElement(skill.icon, {
                                        width: "48px",
                                        height: "48px"
                                    })}
                                </SkillIcon>
                                <SkillName>{skill.name}</SkillName>
                                <SkillCategory>
                                    {getSkillCategory(skill.name)}
                                </SkillCategory>
                            </SkillCard>
                        ))}
                    </SkillsGrid>
                )}
            </ContentContainer>
        </PageContainer>
    );
};

// Функция для определения категории навыка
const getSkillCategory = (skillName: string): string => {
    if (["HTML5", "CSS3", "JavaScrip"].includes(skillName)) {
        return "База";
    }
    if (
        [
            "CSS3",
            "SCSS/SASS",
            "Styled Components",
            "Bootstrap",
            "Tailwind CSS"
        ].includes(skillName)
    ) {
        return "Стилизация";
    }
    if (["JavaScript", "TypeScript"].includes(skillName)) {
        return "Языки";
    }
    if (["React", "React Native", "Electron", "Next.js"].includes(skillName)) {
        return "Frontend";
    }
    if (["Node.js", "Express", "NestJS"].includes(skillName)) {
        return "Backend";
    }
    if (["Git", "Docker", "Figma"].includes(skillName)) {
        return "Инструменты";
    }
    if (["Vite", "Webpack"].includes(skillName)) {
        return "Сборшики";
    }
    return "Другое";
};

/* ---------- СТИЛИ ---------- */
const PageContainer = styled.div`
    position: relative;
    min-height: 100vh;
    padding: clamp(16px, 3vw, 40px) clamp(16px, 3vw, 40px) 0;
    box-sizing: border-box;
    background: var(--color-bg);
    color: ${currentWhite};
    overflow-x: hidden;
`;

const ContentContainer = styled.div`
    position: relative;
    z-index: 20;
    margin-top: 30px;
    width: 100%;
    min-height: 100vh;
`;

const TabsContainer = styled.div`
    position: relative;
    z-index: 20;
    display: flex;
    justify-content: space-evenly;
    gap: 16px;
    margin-top: clamp(16px, 3vw, 40px);
    padding-top: 10px;
`;

const Tab = styled.button<{ $active: boolean }>`
    width: clamp(140px, 25vw, 365px);
    font-size: clamp(22px, 3.2vw, 46px);
    border: none;
    border-radius: 60px;
    background-color: var(--color-surface);
    color: ${({ $active }) => ($active ? "var(--color-accent)" : currentWhite)};
    cursor: pointer;
    padding: 10px 20px;
    transition: color 0.3s ease;
    z-index: 20;

    &:hover {
        color: var(--color-accent);
    }
`;

const ProjectsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr));
    gap: clamp(16px, 2.5vw, 30px);
    padding: clamp(8px, 2vw, 20px) 0;
    position: relative;
    z-index: 20;
`;

const ProjectCard = styled.div`
    background: var(--color-card);
    border: 1px solid rgba(0, 255, 0, 0.1);
    border-radius: 12px;
    overflow: hidden;
    transition:
        transform 0.3s ease,
        box-shadow 0.3s ease;

    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0, 255, 0, 0.1);
    }
`;

const ProjectImage = styled.img`
    width: 100%;
    height: 200px;
    object-fit: cover;
`;

const ProjectContent = styled.div`
    padding: 20px;
`;

const ProjectTitle = styled.h3`
    font-size: 22px;
    margin-bottom: 10px;
    color: var(--color-accent);
`;

const ProjectDescription = styled.p`
    color: var(--color-text);
    opacity: 0.8;
    font-size: 16px;
    line-height: 1.5;
    margin-bottom: 15px;
`;

const TechStack = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 20px;
`;

const TechTag = styled.span`
    background: rgba(0, 255, 0, 0.1);
    color: var(--color-accent);
    padding: 5px 10px;
    border-radius: 15px;
    font-size: 14px;
`;

const ProjectLink = styled.a`
    display: inline-block;
    color: #0a0a0a;
    background: #00ff00;
    padding: 10px 20px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
    transition: background 0.3s ease;

    &:hover {
        background: #00cc00;
    }
`;

const SkillsGrid = styled.div`
    position: relative;
    z-index: 20;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(180px, 40vw), 1fr));
    gap: clamp(12px, 2vw, 25px);
    padding: clamp(8px, 2vw, 20px) 0;
`;

const SkillCard = styled.div`
    background: var(--color-card);
    border-radius: 12px;
    padding: 25px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    border: 1px solid rgba(0, 255, 0, 0.1);
    position: relative;

    &::after {
        content: "";
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        border-radius: 14px;
        border: 2px solid transparent;
        background: linear-gradient(90deg, #ffeb3b, #4caf50) border-box;
        -webkit-mask:
            linear-gradient(#fff 0 0) padding-box,
            linear-gradient(#fff 0 0);
        mask:
            linear-gradient(#fff 0 0) padding-box,
            linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    &:hover {
        transform: scale(1.05);
        background: #222;
        box-shadow: 0 0 20px rgba(0, 255, 0, 0.2);

        &::after {
            opacity: 1;
            animation: moveLine 2s linear infinite;
        }
    }

    @keyframes moveLine {
        to {
            filter: hue-rotate(360deg);
        }
    }
`;

const SkillIcon = styled.div`
    width: 48px;
    height: 48px;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
        width: 100%;
        height: 100%;
        fill: currentColor;
    }
`;

const SkillName = styled.div`
    font-size: 18px;
    font-weight: bold;
    color: var(--color-accent);
    margin-bottom: 5px;
    text-align: center;
`;

const SkillCategory = styled.div`
    font-size: 12px;
    color: #888;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-top: 5px;
    padding: 4px 8px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 20px;
`;

export default ProjectPage;
