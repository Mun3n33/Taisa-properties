// Site-wide settings. Only list pages that exist: each new page adds one line here.
export type NavItem = { label: string; href: string };

export const siteConfig = {
  name: "Taisa Properties",
  mainNav: [
    { label: "Home", href: "/" },
    { label: "Browse land", href: "/listings" },
  ] satisfies NavItem[],
};
