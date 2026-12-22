import { SITE_METADATA } from "../data/site";
import { GLOSSARY_ENTRIES } from "../data/glossary";
import { TEACHERS } from "../data/teachers";
import { GALLERY_ITEMS } from "../data/gallery";
import { INTRODUCTION_FAQS } from "../data/faq";
import { FEATURED_VIDEOS, type FeaturedVideoMeta } from "../data/videos";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageJsonLdInput {
  pathname: string;
  canonicalUrl: string;
  pageTitle: string;
  description: string;
  imageUrl: string;
  breadcrumbs?: BreadcrumbItem[];
  modifiedTime?: string;
}

const SITE_URL = SITE_METADATA.siteUrl;
const WEBSITE_ID = `${SITE_URL}/#website`;
const MONASTERY_ID = `${SITE_URL}/#monastery`;

/** Normalize Astro route pathname (strip trailing slash and `.html` emitted under build.format: "file"). */
export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const clean = pathname
    .replace(/^\/+/, "")
    .replace(/\/+$/, "")
    .replace(/\.html$/, "");
  if (!clean || clean === "index") return "/";
  return `/${clean}`;
}

/** Build a normalized canonical URL with no trailing slash (except root `/`). */
export function buildCanonicalUrl(pathname: string, siteUrl: string = SITE_URL): string {
  const normalized = normalizeRoutePath(pathname);
  return `${siteUrl}${normalized}`;
}

function buildVideoObjectSchema(video: FeaturedVideoMeta, pageUrl: string) {
  return {
    "@type": "VideoObject",
    "@id": `${pageUrl}#video-${video.videoId}`,
    name: video.title,
    description: video.summary,
    thumbnailUrl: [video.thumbnailUrl],
    uploadDate: video.uploadDate,
    embedUrl: `https://www.youtube.com/embed/${video.videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.videoId}`,
    publisher: {
      "@type": "Organization",
      name: video.channelName,
      ...(video.channelUrl ? { url: video.channelUrl } : {}),
    },
    isPartOf: { "@id": `${pageUrl}#webpage` },
  };
}

/** Global WebSite and BuddhistTemple/Organization Knowledge Graph nodes. */
export function getGlobalKnowledgeGraph() {
  const websiteSchema = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_METADATA.name,
    alternateName: [SITE_METADATA.tibetanName, SITE_METADATA.shortName, "Sanjauli Monastery"],
    description: SITE_METADATA.description,
    inLanguage: ["en", "bo"],
    publisher: {
      "@id": MONASTERY_ID,
    },
  };

  const monasterySchema: Record<string, unknown> = {
    "@type": ["BuddhistTemple", "Place", "Organization"],
    "@id": MONASTERY_ID,
    name: SITE_METADATA.name,
    alternateName: [
      SITE_METADATA.tibetanName,
      SITE_METADATA.shortName,
      "Jonang Takten Phuntsok Choeling",
      "Sanjauli Monastery",
      "ཇོ་ནང་མ་དགོན་རྟག་བརྟན་ཕུན་ཚོགས་ཆོས་གླིང་།",
    ],
    description: SITE_METADATA.description,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo512x512.jpg`,
    image: `${SITE_URL}/logo512x512.jpg`,
    foundingDate: SITE_METADATA.foundingDate,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sanjauli",
      addressLocality: "Shimla",
      addressRegion: "Himachal Pradesh",
      postalCode: "171006",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_METADATA.geo.latitude,
      longitude: SITE_METADATA.geo.longitude,
    },
    telephone: SITE_METADATA.contact.phone,
    email: SITE_METADATA.contact.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Monastery Office",
      telephone: SITE_METADATA.contact.phone,
      email: SITE_METADATA.contact.email,
      areaServed: "Worldwide",
      availableLanguage: ["English", "Tibetan"],
    },
    knowsAbout: [
      "Jonang Tibetan Buddhism",
      "Shentong Madhyamaka",
      "Kālacakra Tantra",
      "Six-fold Vajrayoga",
      "Dölpopa Sherab Gyaltsen",
      "Jetsun Tāranātha",
      "Tathāgatagarbha",
      "Buddhist Epistemology (Pramāṇa)",
    ],
  };

  if (SITE_METADATA.sameAs.length > 0) {
    monasterySchema.sameAs = [...SITE_METADATA.sameAs];
  }

  return [websiteSchema, monasterySchema];
}

/** Build BreadcrumbList schema, guarding against duplicate root `/` entries. */
export function getBreadcrumbSchema(breadcrumbs: BreadcrumbItem[], pageUrl?: string) {
  if (!breadcrumbs || breadcrumbs.length === 0) return null;

  const filtered = breadcrumbs.filter(
    (b) => b.path !== "/" && b.name.trim().toLowerCase() !== "home"
  );
  if (filtered.length === 0) return null;

  const itemListElement = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
    ...filtered.map((b, index) => ({
      "@type": "ListItem",
      position: index + 2,
      name: b.name,
      item: buildCanonicalUrl(b.path),
    })),
  ];

  return {
    "@type": "BreadcrumbList",
    ...(pageUrl ? { "@id": `${pageUrl}#breadcrumb` } : {}),
    itemListElement,
  };
}

/** Route-specific Schema.org nodes tailored to each canonical page's content. */
export function getPageSpecificSchema(
  pathname: string,
  meta?: {
    canonicalUrl?: string;
    imageUrl?: string;
    modifiedTime?: string;
  }
): Record<string, unknown>[] {
  const clean = pathname.replace(/^\/+/, "").replace(/\/+$/, "");
  const pageUrl = meta?.canonicalUrl ?? buildCanonicalUrl(pathname);

  if (clean === "glossary") {
    return [
      {
        "@type": "DefinedTermSet",
        "@id": `${SITE_URL}/glossary#terms`,
        name: "Jonang Doctrinal & Philosophical Lexicon",
        description:
          "Canonical glossary of Tibetan, Sanskrit, and English terminology for Shentong Madhyamaka, Kālacakra Tantra, and monastic life.",
        inLanguage: ["en", "bo", "sa"],
        hasDefinedTerm: GLOSSARY_ENTRIES.map((entry) => ({
          "@type": "DefinedTerm",
          termCode: entry.id,
          name: entry.termEn,
          alternateName: [entry.termBo, entry.wylie, ...(entry.termSkt ? [entry.termSkt] : [])],
          description: entry.shortDef,
          inDefinedTermSet: `${SITE_URL}/glossary#terms`,
          url: `${SITE_URL}/glossary#${entry.id}`,
        })),
      },
    ];
  }

  if (clean === "monastery") {
    return [buildVideoObjectSchema(FEATURED_VIDEOS.monastery, pageUrl)];
  }

  if (clean === "doctrine") {
    return [
      {
        "@type": "ScholarlyArticle",
        "@id": `${SITE_URL}/doctrine#article`,
        headline: "The Jonang Doctrine & Shentong View of Ultimate Buddha-Nature",
        description:
          "Comprehensive scholarly presentation of Shentong Great Madhyamaka, the Third Turning of the Dharma Wheel, and Dölpopa's Mountain Doctrine.",
        inLanguage: "en",
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        ...(meta?.imageUrl ? { image: meta.imageUrl } : {}),
        ...(meta?.modifiedTime ? { dateModified: meta.modifiedTime } : {}),
        author: { "@id": MONASTERY_ID },
        publisher: { "@id": MONASTERY_ID },
        about: [
          "Shentong",
          "Madhyamaka",
          "Tathāgatagarbha",
          "Dölpopa Sherab Gyaltsen",
          "Rangtong vs Shentong",
        ],
        url: `${SITE_URL}/doctrine`,
      },
      buildVideoObjectSchema(FEATURED_VIDEOS.doctrine, pageUrl),
    ];
  }

  if (clean === "kalachakra") {
    return [
      {
        "@type": "ScholarlyArticle",
        "@id": `${SITE_URL}/kalachakra#article`,
        headline: "The Kālacakra Six-fold Vajrayoga in the Jonang Dro Transmission",
        description:
          "Doctrinal and contemplative manual of the Dro lineage completion stage: dark retreat three isolations and the Six-fold Vajrayoga (Sbyor drug).",
        inLanguage: "en",
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        ...(meta?.imageUrl ? { image: meta.imageUrl } : {}),
        ...(meta?.modifiedTime ? { dateModified: meta.modifiedTime } : {}),
        author: { "@id": MONASTERY_ID },
        publisher: { "@id": MONASTERY_ID },
        about: [
          "Kālacakra Tantra",
          "Six-fold Vajrayoga",
          "Dro Lineage",
          "Three Isolations (Mun khang)",
          "Sahajakāya",
        ],
        url: `${SITE_URL}/kalachakra`,
      },
    ];
  }

  if (clean === "curriculum") {
    return [
      {
        "@type": "EducationalOccupationalProgram",
        "@id": `${SITE_URL}/curriculum#program`,
        name: "18-Year Jonang Monastic Curriculum & Dzamthang Shedra",
        description:
          "Rigorous 18-year progressive monastic degree syllabus spanning Tibetan grammar, Buddhist epistemology (Pramāṇa), the Five Great Treatises, and solitary Kālacakra retreat.",
        provider: { "@id": MONASTERY_ID },
        educationalProgramMode: "Full-time monastic residency",
        timeToComplete: "P18Y",
        url: `${SITE_URL}/curriculum`,
      },
    ];
  }

  if (clean === "teachers") {
    const historicalMasters = [
      {
        name: "Kunpang Thukje Tsöndrü",
        alternateName: "ཀུན་སྤངས་ཐུགས་རྗེ་བརྩོན་འགྲུས།",
        birthDate: "1243",
        deathDate: "1313",
        url: `${SITE_URL}/teachers#kunpang`,
        description:
          "Unified seventeen Dro Kālacakra transmission currents and founded Jomonang Monastery (1294).",
      },
      {
        name: "Dölpopa Sherab Gyaltsen",
        alternateName: "དོལ་པོ་པ་ཤེས་རབ་རྒྱལ་མཚན།",
        birthDate: "1292",
        deathDate: "1361",
        url: `${SITE_URL}/teachers#dolpopa`,
        description: "The Omniscient Buddha from Dölpo, formulator of Shentong Madhyamaka.",
        sameAs: "https://en.wikipedia.org/wiki/Dolpopa_Sherab_Gyaltsen",
      },
      {
        name: "Jetsun Tāranātha",
        alternateName: "རྗེ་བཙུན་ཏཱ་ར་ནཱ་ཐ།",
        birthDate: "1575",
        deathDate: "1635",
        url: `${SITE_URL}/teachers#taranatha`,
        description: "Paramount Jonang historian, scholar, and master of Kālacakra Tantra.",
        sameAs: "https://en.wikipedia.org/wiki/Taranatha",
      },
      {
        name: "H.H. 9th Khalkha Jetsun Dampa",
        alternateName: "འཇམ་དཔལ་རྣམ་གྲོལ་ཆོས་ཀྱི་རྒྱལ་མཚན།",
        birthDate: "1933",
        deathDate: "2012",
        url: `${SITE_URL}/teachers#jetsun-dampa`,
        description: "Appointed head of the Jonang tradition in exile by H.H. the 14th Dalai Lama.",
        sameAs: "https://en.wikipedia.org/wiki/Jampel_Namdrol_Ch%C3%B6kyi_Gyaltsen",
      },
      {
        name: "Lama Jinpa Gyatso",
        alternateName: "བླ་མ་སྦྱིན་པ་རྒྱ་མཚོ།",
        url: `${SITE_URL}/teachers#lama-jinpa`,
        description:
          "Established Sangye Choeling Monastery in Sanjauli, Shimla (1962–1963) and offered it to H.H. the 14th Dalai Lama in 1990.",
      },
    ];

    const residentMasters = TEACHERS.map((teacher) => ({
      name: teacher.name,
      ...(teacher.tibetanName ? { alternateName: teacher.tibetanName } : {}),
      jobTitle: teacher.roles.join(" · "),
      description: teacher.portraitAlt,
      url: `${SITE_URL}/teachers#${teacher.id}`,
      image: new URL(teacher.portrait.src, SITE_URL).toString(),
      affiliation: { "@id": MONASTERY_ID },
    }));

    const allPeople = [...historicalMasters, ...residentMasters];

    return [
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/teachers#masters`,
        name: "Holders of the Jonang Lineage",
        description:
          "Historic and contemporary masters, abbots, and Vajra holders of the unbroken Jonang Dro transmission.",
        numberOfItems: allPeople.length,
        itemListElement: allPeople.map((person, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Person",
            ...person,
          },
        })),
      },
    ];
  }

  if (clean === "introduction") {
    return [
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/introduction#faq`,
        name: "Frequently Asked Questions About the Jonang Tradition",
        mainEntity: INTRODUCTION_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ];
  }

  if (clean === "gallery") {
    return [
      {
        "@type": "ImageGallery",
        "@id": `${SITE_URL}/gallery#gallery`,
        name: "Main Jonang Takten Phuntsok Choeling Photo Gallery",
        description:
          "Visual chronicle of daily monastic life, liturgical ceremonies, shedra study, and sacred art in Sanjauli, Shimla.",
        url: `${SITE_URL}/gallery`,
        publisher: { "@id": MONASTERY_ID },
        associatedMedia: GALLERY_ITEMS.map((item) => ({
          "@type": "ImageObject",
          name: item.title,
          caption: item.alt,
          contentUrl: new URL(item.image.src, SITE_URL).toString(),
          width: item.image.width,
          height: item.image.height,
        })),
      },
    ];
  }

  if (clean === "donate") {
    return [
      {
        "@type": "DonateAction",
        "@id": `${SITE_URL}/donate#action`,
        name: "Support Main Jonang Takten Phuntsok Choeling",
        description:
          "Direct contributions sustaining monastic room, board, healthcare, and 18-year philosophical education in Shimla.",
        recipient: { "@id": MONASTERY_ID },
        target: `${SITE_URL}/donate`,
      },
    ];
  }

  if (clean === "living-tradition") {
    return [
      {
        "@type": "Article",
        "@id": `${SITE_URL}/living-tradition#article`,
        headline: "The Living Tradition & Daily Monastic Life at Jonang Monastery",
        description:
          "Daily schedule, courtyard dialectical debate, sacred butter sculpture, and Himalayan stewardship at Sanjauli, Shimla.",
        inLanguage: "en",
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        ...(meta?.imageUrl ? { image: meta.imageUrl } : {}),
        ...(meta?.modifiedTime ? { dateModified: meta.modifiedTime } : {}),
        author: { "@id": MONASTERY_ID },
        publisher: { "@id": MONASTERY_ID },
        url: `${SITE_URL}/living-tradition`,
      },
    ];
  }

  if (clean === "sitemap") {
    return [];
  }

  return [];
}

/** Assemble the complete Schema.org `@graph` payload for a rendered page. */
export function buildPageJsonLd(input: PageJsonLdInput) {
  const normalizedPath = normalizeRoutePath(input.pathname);
  const clean = normalizedPath.replace(/^\/+/, "");
  const globalGraph = getGlobalKnowledgeGraph();
  const breadcrumbSchema = input.breadcrumbs
    ? getBreadcrumbSchema(input.breadcrumbs, input.canonicalUrl)
    : null;
  const pageSchemas = getPageSpecificSchema(normalizedPath, {
    canonicalUrl: input.canonicalUrl,
    imageUrl: input.imageUrl,
    modifiedTime: input.modifiedTime,
  });

  const webPageType =
    clean === "monastery"
      ? ["WebPage", "AboutPage"]
      : clean === "sitemap"
        ? ["WebPage", "CollectionPage"]
        : "WebPage";

  const webPageSchema: Record<string, unknown> = {
    "@type": webPageType,
    "@id": `${input.canonicalUrl}#webpage`,
    url: input.canonicalUrl,
    name: input.pageTitle,
    description: input.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": MONASTERY_ID },
    ...(clean === "monastery" ? { mainEntity: { "@id": MONASTERY_ID } } : {}),
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: input.imageUrl,
    },
    ...(breadcrumbSchema ? { breadcrumb: { "@id": `${input.canonicalUrl}#breadcrumb` } } : {}),
    ...(input.modifiedTime ? { dateModified: input.modifiedTime } : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...globalGraph,
      webPageSchema,
      ...(breadcrumbSchema ? [breadcrumbSchema] : []),
      ...pageSchemas,
    ],
  };
}
