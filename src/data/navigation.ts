import { STATIC_PAGE_PATHS } from "./staticPages";

export type SiteLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavLink = SiteLink & {
  shortLabel?: string;
  sublinks?: SiteLink[];
};

const MONASTERY_LINKS: SiteLink[] = [
  {
    label: "The Monastery",
    href: STATIC_PAGE_PATHS.monastery,
    description: "History, abbots and the prayer calendar",
  },
  {
    label: "Living Tradition",
    href: STATIC_PAGE_PATHS.livingTradition,
    description: "Daily life, debate, food and sacred arts",
  },
  {
    label: "Gallery",
    href: STATIC_PAGE_PATHS.gallery,
    description: "Photographs of the community",
  },
];

const TEACHING_LINKS: SiteLink[] = [
  {
    label: "Shentong Doctrine",
    href: STATIC_PAGE_PATHS.doctrine,
    description: "The Jonang view of Buddha-nature",
  },
  {
    label: "Kālacakra Practice",
    href: STATIC_PAGE_PATHS.kalachakra,
    description: "The tantra and its six yogas",
  },
  {
    label: "18-Year Curriculum",
    href: STATIC_PAGE_PATHS.curriculum,
    description: "How monks are trained",
  },
  {
    label: "Glossary",
    href: STATIC_PAGE_PATHS.glossary,
    description: "Tibetan and Sanskrit terms explained",
  },
];

export const PRIMARY_NAVIGATION: NavLink[] = [
  { label: "Introduction", href: STATIC_PAGE_PATHS.introduction },
  { label: "Monastery", href: STATIC_PAGE_PATHS.monastery, sublinks: MONASTERY_LINKS },
  { label: "Teachings", href: STATIC_PAGE_PATHS.doctrine, sublinks: TEACHING_LINKS },
  { label: "Lineage & Teachers", shortLabel: "Teachers", href: STATIC_PAGE_PATHS.teachers },
  { label: "Contact", href: "/#contact" },
];

export const FOOTER_NAVIGATION: { heading: string; links: SiteLink[] }[] = [
  {
    heading: "Monastery",
    links: [
      { label: "Introduction", href: STATIC_PAGE_PATHS.introduction },
      ...MONASTERY_LINKS,
      { label: "Lineage & Teachers", href: STATIC_PAGE_PATHS.teachers },
    ],
  },
  { heading: "Teachings", links: TEACHING_LINKS },
];
