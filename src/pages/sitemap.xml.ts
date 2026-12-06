import type { APIRoute } from "astro";
import { STATIC_PAGE_PATHS } from "../data/staticPages";
import { SITE_METADATA } from "../data/site";
import { buildCanonicalUrl } from "../utils/seo";
import { GALLERY_ITEMS } from "../data/gallery";
import mainEntranceImg from "../assets/images/main-entrance.webp";
import housingLandscapeImg from "../assets/images/housing-landscape.webp";
import tibetanLandscapeImg from "../assets/images/landscape_xxl.jpeg";
import protectorThangkaImg from "../assets/images/raudrantaka-dzamthang-thangka.webp";
import kalachakraEmblemImg from "../assets/images/kalachakra-emblem.webp";
import taranathaThangkaImg from "../assets/images/taranatha-dzamthang-thangka.webp";
import refugeTreeImg from "../assets/images/jonang-refuge-tree.webp";
import yardRitualImg from "../assets/images/yard-ritual.webp";
import riteSutraImg from "../assets/images/rite-sutra.webp";
import butterLampImg from "../assets/images/butter-lamp.webp";
import kalachakraBannerImg from "../assets/images/kalachakra-banner.webp";

const SITE_URL = import.meta.env.SITE ?? SITE_METADATA.siteUrl;
const LAST_MODIFIED = SITE_METADATA.lastModified;

interface SitemapImage {
  loc: string;
  title: string;
}

interface SitemapEntry {
  path: string;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  priority: string;
  lastmod: string;
  images?: SitemapImage[];
}

function absUrl(assetSrc: string): string {
  return new URL(assetSrc, SITE_URL).toString();
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const entries: SitemapEntry[] = [
  {
    path: "/",
    changefreq: "weekly",
    priority: "1.0",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(mainEntranceImg.src),
        title:
          "Monks gathered in front of Main Jonang Takten Phuntsok Choeling in Sanjauli, Shimla",
      },
      {
        loc: `${SITE_URL}/logo512x512.jpg`,
        title: "Main Jonang Takten Phuntsok Choeling Monastery Seal",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.monastery,
    changefreq: "monthly",
    priority: "0.9",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(housingLandscapeImg.src),
        title: "Main Jonang Takten Phuntsok Choeling on Sanjauli ridge, Shimla",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.introduction,
    changefreq: "monthly",
    priority: "0.9",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(tibetanLandscapeImg.src),
        title: "Panoramic Himalayan landscape illustrating the Jonang Tibetan Buddhist tradition",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.doctrine,
    changefreq: "monthly",
    priority: "0.95",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(protectorThangkaImg.src),
        title: "19th-Century Thangka of Mahakala Raudrantaka in Jonang Dzamthang Style",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.kalachakra,
    changefreq: "monthly",
    priority: "0.95",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(kalachakraEmblemImg.src),
        title: "The All-Powerful Ten-Fold Syllable Monogram of Kalachakra",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.curriculum,
    changefreq: "monthly",
    priority: "0.85",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(taranathaThangkaImg.src),
        title: "19th-Century Thangka of Jetsun Taranatha in Jonang Dzamthang Style",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.teachers,
    changefreq: "monthly",
    priority: "0.85",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(refugeTreeImg.src),
        title: "19th-Century Jonang Lineage Refuge Tree Thangka",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.livingTradition,
    changefreq: "monthly",
    priority: "0.85",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(yardRitualImg.src),
        title: "Monastic sangha gathered in the courtyard of Main Jonang Monastery, Shimla",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.glossary,
    changefreq: "monthly",
    priority: "0.9",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(riteSutraImg.src),
        title: "Resident monk reciting canonical Tibetan pecha texts",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.gallery,
    changefreq: "monthly",
    priority: "0.8",
    lastmod: LAST_MODIFIED,
    images: GALLERY_ITEMS.map((item) => ({
      loc: absUrl(item.image.src),
      title: item.title,
    })),
  },
  {
    path: STATIC_PAGE_PATHS.donate,
    changefreq: "monthly",
    priority: "0.75",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(butterLampImg.src),
        title: "Altar butter lamps illuminated at Main Jonang Takten Phuntsok Choeling",
      },
    ],
  },
  {
    path: STATIC_PAGE_PATHS.intelligence,
    changefreq: "monthly",
    priority: "0.65",
    lastmod: LAST_MODIFIED,
  },
  {
    path: STATIC_PAGE_PATHS.sitemap,
    changefreq: "monthly",
    priority: "0.5",
    lastmod: LAST_MODIFIED,
    images: [
      {
        loc: absUrl(kalachakraBannerImg.src),
        title: "Panoramic Kalachakra mural painting from Dzamthang Monastery",
      },
    ],
  },
];

export const GET: APIRoute = () => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries
  .map((entry) => {
    const imgTags = entry.images
      ? entry.images
          .map(
            (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
    </image:image>`
          )
          .join("\n")
      : "";

    return `  <url>
    <loc>${escapeXml(buildCanonicalUrl(entry.path, SITE_URL))}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${imgTags ? `\n${imgTags}` : ""}
  </url>`;
  })
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
