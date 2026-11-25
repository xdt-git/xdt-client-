"use client";

import React, { useState } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { ServerStyleSheet, StyleSheetManager } from "styled-components";

/**
 * Puts the styled-components CSS into the prerendered HTML, so pages are styled before
 * any JavaScript runs (no unstyled flash and no layout jump on load).
 */
const StyledComponentsRegistry: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [sheet] = useState(() => new ServerStyleSheet());

    useServerInsertedHTML(() => {
        const styles = sheet.getStyleElement();
        sheet.instance.clearTag();
        return <>{styles}</>;
    });

    if (typeof window !== "undefined") return <>{children}</>;

    return <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>;
};

export default StyledComponentsRegistry;
