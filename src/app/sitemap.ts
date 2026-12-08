import type { MetadataRoute } from "next";
import { PAGES, SITE_URL } from "src/shareds/Const/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return Object.values(PAGES).map(({ path }) => ({ url: `${SITE_URL}${path}` }));
}
