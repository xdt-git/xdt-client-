export const THEME_STORAGE_KEY = "xdt-theme";

/**
 * Runs before the page paints (inlined in <head>), so a saved light theme never flashes dark.
 * Without a saved choice the system preference decides.
 */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;
