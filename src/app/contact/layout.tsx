import { pageMetadata } from "src/shareds/Const/seo";

// The page itself is a client component, so its metadata lives here.
export const metadata = pageMetadata("contact");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
