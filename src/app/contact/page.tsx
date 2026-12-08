"use client";

import React, { useState } from "react";
import { Title } from "src/shareds/Ui-Kit/title";
import styled from "styled-components";
import { black, currentWhite, green, inactive, white, yellow } from "src/shareds/Const/colors";
import { BackgroundLines } from "src/shareds/Ui-Kit/background-lines";
import TgQr from "src/shareds/SVG/QR-code/tg";

import GitHubQr from "src/shareds/SVG/QR-code/github";
import SteamQr from "src/shareds/SVG/QR-code/steam";
import Steam2Qr from "src/shareds/SVG/QR-code/steam2";
import DiscordQr from "src/shareds/SVG/QR-code/discord";
import DiscordSvg from "src/shareds/SVG/global/discord";
import TgChannelQR from "src/shareds/SVG/QR-code/tg-channel";
import Telegram from "src/shareds/SVG/global/telegram";
import GitHubSVG from "src/shareds/SVG/global/github";
import LinkedIn from "src/shareds/SVG/global/linked-in";
import SteamSvg from "src/shareds/SVG/global/steam";
import InstagramSvg from "src/shareds/SVG/global/instagram";
import InstagramQr from "src/shareds/SVG/QR-code/instagram";
import LinkedInQr from "src/shareds/SVG/QR-code/linked-in";
import Scribble from "src/shareds/SVG/global/scribble";

const ProjectPage: React.FC = () => {
    const cardData = [
        {
            id: 1,
            name: "Tg",
            icon: Telegram,
            link: "https://t.me/dabeitex",
            Qr: TgQr
        },
        {
            id: 2,
            name: "TgChanel",
            icon: Telegram,
            link: "https://t.me/xdt_programming",
            Qr: TgChannelQR
        },
        {
            id: 3,
            name: "GitHub",
            icon: GitHubSVG,
            link: "https://github.com/xdt-git",
            Qr: GitHubQr
        },
        {
            id: 4,
            name: "LinkedIn",
            icon: LinkedIn,
            // No profile yet: a card without a link is shown as inactive.
            link: undefined,
            Qr: LinkedInQr
        },
        {
            id: 5,
            name: "Steam  ",
            icon: SteamSvg,
            link: "https://steamcommunity.com/id/dabeiteec/",
            Qr: SteamQr
        },
        {
            id: 6,
            name: "Steam 2",
            icon: SteamSvg,
            link: "https://steamcommunity.com/id/Pididichka/",
            Qr: Steam2Qr
        },
        {
            id: 7,
            name: "Discord",
            icon: DiscordSvg,
            link: "https://discord.gg/bSaV6pMK",
            Qr: DiscordQr
        },
        {
            id: 8,
            name: "Instagram",
            icon: InstagramSvg,
            link: "https://www.instagram.com/about_tsx",
            Qr: InstagramQr
        }
    ];

    return (
        <PageContainer>
            <BackgroundLines variant='projects' />
            <ContentContainer>
                <TitleWrapper>
                    <Title text='Contact' isGradient />
                    <Lead>Пишите в Telegram или заглядывайте на GitHub. QR-коды — чтобы открыть с телефона.</Lead>
                </TitleWrapper>

                <CardContainer>
                    {cardData.map(card => (
                        <Card key={card.id} href={card.link} target='_blank' rel='noopener noreferrer'>
                            <CardHeader>
                                <IconWrapper>
                                    <card.icon />
                                </IconWrapper>
                                <CardName>{card.name}</CardName>
                            </CardHeader>

                            <QRWrapper>
                                <card.Qr />
                                {!card.link && (
                                    <InactiveMark>
                                        <Scribble />
                                        <card.icon />
                                    </InactiveMark>
                                )}
                            </QRWrapper>
                            <CardAction>{card.link ? "Открыть →" : "Недоступно"}</CardAction>
                        </Card>
                    ))}
                </CardContainer>
            </ContentContainer>
        </PageContainer>
    );
};

/* ---------- СТИЛИ ---------- */
const PageContainer = styled.div`
    position: relative;
    min-height: 100vh;
    padding: clamp(16px, 3vw, 40px) 0 0;
    background: var(--color-bg);
    color: ${currentWhite};
    overflow-x: hidden;
`;

const ContentContainer = styled.div`
    position: relative;
    z-index: 20;
    margin: clamp(24px, 4vw, 50px) auto 0;
    width: 100%;
    max-width: 1500px;
    min-height: 100vh;
    padding: 0 clamp(16px, 6vw, 120px) 60px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
`;

const TitleWrapper = styled.header`
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    margin-bottom: clamp(20px, 3vw, 36px);
`;

const Lead = styled.p`
    margin: 0;
    max-width: 640px;
    font-size: clamp(16px, 1.5vw, 20px);
    line-height: 1.5;
    opacity: 0.75;
`;

const CardContainer = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr));
    gap: clamp(14px, 2vw, 24px);
`;

// Glass card like the skills tiles: the accent edge lights up on hover.
// Without a link (no href) it is inactive: no hover, gray badge, scribbled-over QR.
const Card = styled.a`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    padding: 22px;
    border: 1px solid var(--color-border);
    border-radius: 24px;
    background: var(--color-surface);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    color: ${currentWhite};
    text-decoration: none;
    box-sizing: border-box;
    transition:
        transform 0.3s ease,
        box-shadow 0.3s ease;

    &::after {
        content: "";
        position: absolute;
        inset: -1px;
        padding: 1px;
        border-radius: 24px;
        background: linear-gradient(135deg, ${green}, ${yellow});
        -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        opacity: 0;
        transition: opacity 0.3s ease;
        pointer-events: none;
    }

    &:not([href]) {
        cursor: not-allowed;
    }

    &[href]:hover {
        transform: translateY(-4px);
        box-shadow: 0 18px 40px var(--color-card-shadow);

        &::after {
            opacity: 1;
        }
    }
`;

const CardHeader = styled.div`
    display: flex;
    width: 100%;
    align-items: center;
    gap: 14px;
`;

const CardName = styled.h2`
    margin: 0;
    font-size: clamp(20px, 1.6vw, 24px);
    font-weight: 700;
    line-height: 1.2;
    color: ${white};
`;

// The network icon sits on a small accent gradient badge.
const IconWrapper = styled.div`
    flex: 0 0 48px;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    background: linear-gradient(135deg, ${green}, ${yellow});
    color: var(--color-on-accent);
    transition: transform 0.3s ease;

    svg {
        width: 60%;
        height: 60%;
    }

    ${Card}[href]:hover & {
        transform: rotate(-6deg) scale(1.06);
    }

    ${Card}:not([href]) & {
        filter: grayscale(1) brightness(0.75);
    }
`;

// QR on its own light tile, so it scans well in both themes.
const QRWrapper = styled.div`
    position: relative;
    width: min(200px, 100%);
    aspect-ratio: 1;
    padding: 12px;
    border-radius: 18px;
    background: var(--color-qr-tile);
    box-sizing: border-box;

    img {
        display: block;
        width: 100%;
        height: 100%;
        filter: var(--qr-filter);
        transition: transform 0.3s ease;
    }

    ${Card}[href]:hover & img {
        transform: scale(1.03);
    }

    ${Card}:not([href]) & img {
        filter: var(--qr-inactive-filter);
    }
`;

// A marker line over the QR of an inactive card, with the network icon on top.
const InactiveMark = styled.div`
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${black};

    svg {
        position: absolute;
        width: 24%;
        height: 24%;
    }

    svg:first-child {
        width: 100%;
        height: 100%;
    }
`;

const CardAction = styled.span`
    align-self: flex-start;
    font-size: 14px;
    font-weight: 600;
    opacity: 0.7;
    transition: opacity 0.3s ease;

    ${Card}[href]:hover & {
        opacity: 1;
    }

    ${Card}:not([href]) & {
        color: ${inactive};
        opacity: 1;
    }
`;

export default ProjectPage;
