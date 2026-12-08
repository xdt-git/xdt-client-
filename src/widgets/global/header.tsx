"use client";

import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { white, green } from "src/shareds/Const/colors";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header: React.FC = () => {
    const pathname = usePathname();

    const headerTitles = [
        { title: "Home", path: "/home" },
        { title: "Projects", path: "/projects" },
        { title: "Contact", path: "/contact" }
    ];

    // Определяем активную вкладку на основе текущего пути
    const getActiveTab = () => {
        const currentPath = headerTitles.find(item =>
            pathname.startsWith(item.path)
        );
        return currentPath?.title || "Home";
    };

    const [activeTab, setActiveTab] = useState(getActiveTab());

    // Обновляем активную вкладку при изменении пути
    useEffect(() => {
        setActiveTab(getActiveTab());
    }, [pathname]);

    const activeIndex = headerTitles.findIndex(
        item => item.title === activeTab
    );

    // На странице приветствия шапки нет
    if (pathname.startsWith("/welcome")) return null;

    return (
        <StyledHeader>
            <LineContainer>
                {/* Линия справа-налево */}
                <ActiveLine
                    $activeIndex={activeIndex}
                    $totalItems={headerTitles.length}
                />

                {headerTitles.map((item, index) => (
                    <StyledNav
                        key={item.title}
                        $isActive={activeTab === item.title}
                        href={item.path}
                        onClick={() => setActiveTab(item.title)}
                        $itemIndex={index}
                        $totalItems={headerTitles.length}
                    >
                        {item.title}
                    </StyledNav>
                ))}
            </LineContainer>
        </StyledHeader>
    );
};

// Стили остаются без изменений
const StyledHeader = styled.header`
    width: 100%;
    z-index: 5;
    padding: 20px clamp(16px, 4vw, 70px) 0;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    position: relative;
`;

const LineContainer = styled.nav`
    display: flex;
    gap: clamp(20px, 6vw, 120px);
    position: relative;
`;

const StyledNav = styled(Link)<{
    $isActive: boolean;
    $itemIndex: number;
    $totalItems: number;
}>`
    background-color: transparent;
    text-decoration: none;
    color: ${({ $isActive }) => ($isActive ? green : white)};
    cursor: pointer;
    font-size: clamp(16px, 1.4vw, 20px);
    padding: 10px 0;
    transition: color 0.3s ease;
    position: relative;
    z-index: 2;
    flex: 1;
    text-align: center;
    &:hover {
        color: ${white};
    }
`;

const ActiveLine = styled.div<{
    $activeIndex: number;
    $totalItems: number;
}>`
    position: absolute;
    bottom: 0;
    height: 2px;
    background-color: ${green};
    transition: all 0.3s ease;
    z-index: 1;
    right: 0;

    width: ${({ $activeIndex, $totalItems }) =>
        `${100 - ($activeIndex / $totalItems) * 100}%`};

    background: linear-gradient(
        to right,
        transparent 0%,
        ${green} 80%,
        ${green} 20%,
        transparent 100%
    );
`;

export default Header;
