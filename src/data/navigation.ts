import { STATIC_PAGE_PATHS } from "./staticPages";

export type SiteLink = {
  label: string;
  href: string;
  shortLabel?: string;
};

export type NavLink = SiteLink & {
  sublinks?: SiteLink[];
};

export const PRIMARY_NAVIGATION: NavLink[] = [
  { label: "Introduction", href: STATIC_PAGE_PATHS.introduction },
  {
    label: "Monastery",
    shortLabel: "Monastery",
    href: STATIC_PAGE_PATHS.monastery,
    sublinks: [
      { label: "The Monastery", href: STATIC_PAGE_PATHS.monastery },
      { label: "Living Tradition", href: STATIC_PAGE_PATHS.livingTradition },
    ],
  },
  {
    label: "Teachings",
    shortLabel: "Teachings",
    href: STATIC_PAGE_PATHS.doctrine,
    sublinks: [
      { label: "Shentong Doctrine", href: STATIC_PAGE_PATHS.doctrine },
      { label: "Kālacakra Practice", href: STATIC_PAGE_PATHS.kalachakra },
      { label: "18-Year Curriculum", href: STATIC_PAGE_PATHS.curriculum },
      { label: "Glossary", href: STATIC_PAGE_PATHS.glossary },
    ],
  },
  { label: "Lineage & Teachers", shortLabel: "Teachers", href: STATIC_PAGE_PATHS.teachers },
  { label: "Gallery", shortLabel: "Gallery", href: STATIC_PAGE_PATHS.gallery },
  { label: "Contact", href: "/#contact" },
];

export const FOOTER_NAVIGATION = [
  {
    heading: "Explore the tradition",
    links: [
      { label: "Home", href: "/" },
      { label: "Introduction", href: STATIC_PAGE_PATHS.introduction },
      { label: "The Monastery", href: STATIC_PAGE_PATHS.monastery },
      { label: "Living Tradition", href: STATIC_PAGE_PATHS.livingTradition },
      { label: "Shentong Doctrine", href: STATIC_PAGE_PATHS.doctrine },
      { label: "Kālacakra Practice", href: STATIC_PAGE_PATHS.kalachakra },
      { label: "18-Year Curriculum", href: STATIC_PAGE_PATHS.curriculum },
      { label: "Glossary", href: STATIC_PAGE_PATHS.glossary },
    ],
  },
  {
    heading: "Community & support",
    links: [
      { label: "Lineage & Teachers", href: STATIC_PAGE_PATHS.teachers },
      { label: "Gallery", href: STATIC_PAGE_PATHS.gallery },
      { label: "Support & Donate", href: STATIC_PAGE_PATHS.donate },
      { label: "Sitemap", href: STATIC_PAGE_PATHS.sitemap },
    ],
  },
] as const;
