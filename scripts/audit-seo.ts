import fs from "fs";
import path from "path";
import sharp from "sharp";

console.log("==================================================");
console.log("  JONANG ASTRO — SYSTEMATIC SEO & METADATA AUDIT  ");
console.log("==================================================\n");

const DIST_DIR = path.resolve("dist");
const PUBLIC_DIR = path.resolve("public");

let failureCount = 0;
let warningCount = 0;

function fail(msg: string) {
  console.error(`  ❌ [ERROR] ${msg}`);
  failureCount++;
}

function warn(msg: string) {
  console.warn(`  ⚠️  [WARN]  ${msg}`);
  warningCount++;
}

function pass(msg: string) {
  console.log(`  ✓ ${msg}`);
}

function walkHtmlFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkHtmlFiles(full));
    else if (entry.name.endsWith(".html")) results.push(full);
  }
  return results;
}

// 1. Audit public/robots.txt
console.log("1. Auditing robots.txt...");
const robotsPath = path.join(PUBLIC_DIR, "robots.txt");
if (!fs.existsSync(robotsPath)) {
  fail("public/robots.txt does not exist!");
} else {
  const robotsContent = fs.readFileSync(robotsPath, "utf-8");
  if (!robotsContent.includes("User-agent:")) fail("robots.txt missing User-agent directive");
  if (!robotsContent.includes("Sitemap: https://jonang.in/sitemap.xml"))
    fail("robots.txt missing Sitemap directive pointing to https://jonang.in/sitemap.xml");
  if (!robotsContent.includes("Host: https://jonang.in")) warn("robots.txt missing Host directive");
  pass("public/robots.txt is valid and points to canonical sitemap.");
}

// 2. Audit public/site.webmanifest
console.log("\n2. Auditing site.webmanifest...");
const manifestPath = path.join(PUBLIC_DIR, "site.webmanifest");
if (!fs.existsSync(manifestPath)) {
  fail("public/site.webmanifest does not exist!");
} else {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
    if (!manifest.name || !manifest.short_name) {
      fail("site.webmanifest has empty name or short_name");
    } else {
      pass(`site.webmanifest valid ("${manifest.short_name}").`);
    }
  } catch (e: unknown) {
    fail(`site.webmanifest invalid JSON: ${e instanceof Error ? e.message : String(e)}`);
  }
}

// 3. Audit dist/sitemap.xml
console.log("\n3. Auditing dist/sitemap.xml...");
const sitemapPath = path.join(DIST_DIR, "sitemap.xml");
const expectedPaths = [
  "https://jonang.in/",
  "https://jonang.in/monastery",
  "https://jonang.in/introduction",
  "https://jonang.in/doctrine",
  "https://jonang.in/kalachakra",
  "https://jonang.in/curriculum",
  "https://jonang.in/teachers",
  "https://jonang.in/living-tradition",
  "https://jonang.in/glossary",
  "https://jonang.in/gallery",
  "https://jonang.in/donate",
  "https://jonang.in/sitemap",
];

if (!fs.existsSync(sitemapPath)) {
  fail("dist/sitemap.xml does not exist! (Did you run 'pnpm run build'?)");
} else {
  const sitemapContent = fs.readFileSync(sitemapPath, "utf-8");

  for (const exp of expectedPaths) {
    if (!sitemapContent.includes(`<loc>${exp}</loc>`)) {
      fail(`sitemap.xml is missing expected URL: ${exp}`);
    }
  }

  if (!sitemapContent.includes("xmlns:image=")) {
    fail("sitemap.xml missing Google Image XML namespace");
  }
  const imageMatches = sitemapContent.match(/<image:image>/g) ?? [];
  if (imageMatches.length < 10) {
    warn(`sitemap.xml only includes ${imageMatches.length} <image:image> entries`);
  }

  pass(
    `sitemap.xml verified with all ${expectedPaths.length} canonical routes and ${imageMatches.length} image entries.`
  );
}

// 4. Audit 404.html
console.log("\n4. Auditing dist/404.html...");
const notFoundPath = path.join(DIST_DIR, "404.html");
if (!fs.existsSync(notFoundPath)) {
  fail("dist/404.html is missing!");
} else {
  const notFoundHtml = fs.readFileSync(notFoundPath, "utf-8");
  if (!notFoundHtml.includes("noindex")) {
    fail("dist/404.html must include a noindex robots directive");
  } else {
    pass("dist/404.html exists and is marked noindex.");
  }
}

// 5. Page-by-page HTML metadata, heading, image, and JSON-LD audit
console.log("\n5. Auditing HTML files in dist/ for on-page & structured-data SEO...");

interface PageCheck {
  relPath: string;
  expectedCanonical: string;
  expectedH1Contains?: string;
  requireBreadcrumbs?: boolean;
  expectedOgType?: "website" | "article";
  requiredSchemas?: string[];
}

const PAGES_TO_CHECK: PageCheck[] = [
  { relPath: "index.html", expectedCanonical: "https://jonang.in/", requireBreadcrumbs: false },
  {
    relPath: "monastery/index.html",
    expectedCanonical: "https://jonang.in/monastery",
    expectedH1Contains: "Monastery",
    requireBreadcrumbs: true,
    requiredSchemas: ["AboutPage", "VideoObject"],
  },
  {
    relPath: "doctrine/index.html",
    expectedCanonical: "https://jonang.in/doctrine",
    expectedH1Contains: "Doctrine",
    requireBreadcrumbs: true,
    expectedOgType: "article",
    requiredSchemas: ["ScholarlyArticle", "VideoObject"],
  },
  {
    relPath: "kalachakra/index.html",
    expectedCanonical: "https://jonang.in/kalachakra",
    expectedH1Contains: "Kālacakra",
    requireBreadcrumbs: true,
    expectedOgType: "article",
    requiredSchemas: ["ScholarlyArticle"],
  },
  {
    relPath: "curriculum/index.html",
    expectedCanonical: "https://jonang.in/curriculum",
    expectedH1Contains: "Curriculum",
    requireBreadcrumbs: true,
    requiredSchemas: ["EducationalOccupationalProgram"],
  },
  {
    relPath: "teachers/index.html",
    expectedCanonical: "https://jonang.in/teachers",
    expectedH1Contains: "Lineage",
    requireBreadcrumbs: true,
    requiredSchemas: ["ItemList"],
  },
  {
    relPath: "living-tradition/index.html",
    expectedCanonical: "https://jonang.in/living-tradition",
    expectedH1Contains: "Tradition",
    requireBreadcrumbs: true,
    expectedOgType: "article",
    requiredSchemas: ["Article"],
  },
  {
    relPath: "introduction/index.html",
    expectedCanonical: "https://jonang.in/introduction",
    expectedH1Contains: "Introduction",
    requireBreadcrumbs: true,
    requiredSchemas: ["FAQPage"],
  },
  {
    relPath: "glossary/index.html",
    expectedCanonical: "https://jonang.in/glossary",
    requireBreadcrumbs: true,
    requiredSchemas: ["DefinedTermSet"],
  },
  {
    relPath: "gallery/index.html",
    expectedCanonical: "https://jonang.in/gallery",
    requireBreadcrumbs: true,
    requiredSchemas: ["ImageGallery"],
  },
  {
    relPath: "donate/index.html",
    expectedCanonical: "https://jonang.in/donate",
    requireBreadcrumbs: true,
    requiredSchemas: ["DonateAction"],
  },
  {
    relPath: "sitemap/index.html",
    expectedCanonical: "https://jonang.in/sitemap",
    requireBreadcrumbs: true,
    requiredSchemas: ["CollectionPage"],
  },
];

const seenTitles = new Map<string, string>();
const seenDescriptions = new Map<string, string>();

for (const page of PAGES_TO_CHECK) {
  const altRelPath = page.relPath.endsWith("/index.html")
    ? page.relPath.replace(/\/index\.html$/, ".html")
    : page.relPath;
  const filePath = fs.existsSync(path.join(DIST_DIR, page.relPath))
    ? path.join(DIST_DIR, page.relPath)
    : path.join(DIST_DIR, altRelPath);
  if (!fs.existsSync(filePath)) {
    fail(`Built file missing: ${page.relPath} (or ${altRelPath})`);
    continue;
  }

  const html = fs.readFileSync(filePath, "utf-8");

  // Title check
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    fail(`${page.relPath}: Missing or empty <title> tag`);
  } else {
    const title = titleMatch[1].trim().replace(/&amp;/g, "&");
    if (title.length < 25 || title.length > 62) {
      warn(`${page.relPath}: <title> length (${title.length}) outside 25-62 range: "${title}"`);
    }
    if (seenTitles.has(title)) {
      fail(`${page.relPath}: Duplicate <title> identical to ${seenTitles.get(title)}`);
    } else {
      seenTitles.set(title, page.relPath);
    }
  }

  // Meta description check
  const descMatch =
    html.match(/<meta\s+name=["']description["']\s+content="([^"]+)"/i) ||
    html.match(/<meta\s+name=["']description["']\s+content='([^']+)'/i);
  if (!descMatch || !descMatch[1].trim()) {
    fail(`${page.relPath}: Missing or empty <meta name="description">`);
  } else {
    const desc = descMatch[1].trim();
    if (desc.length < 90 || desc.length > 200) {
      warn(`${page.relPath}: Description length (${desc.length}) outside 90-200 range: "${desc}"`);
    }
    if (seenDescriptions.has(desc)) {
      fail(`${page.relPath}: Duplicate description identical to ${seenDescriptions.get(desc)}`);
    } else {
      seenDescriptions.set(desc, page.relPath);
    }
  }

  // Canonical & Robots checks
  const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!canonMatch) {
    fail(`${page.relPath}: Missing <link rel="canonical">`);
  } else if (canonMatch[1].trim() !== page.expectedCanonical) {
    fail(
      `${page.relPath}: Canonical mismatch. Got "${canonMatch[1].trim()}", expected "${page.expectedCanonical}"`
    );
  }
  if (!html.includes('name="robots"')) {
    fail(`${page.relPath}: Missing <meta name="robots">`);
  }

  // Open Graph & Twitter checks (including real pixel dimension verification)
  const ogImageMatch = html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i);
  const ogWidthMatch = html.match(
    /<meta\s+property=["']og:image:width["']\s+content=["']([^"']+)["']/i
  );
  const ogHeightMatch = html.match(
    /<meta\s+property=["']og:image:height["']\s+content=["']([^"']+)["']/i
  );
  if (!html.includes('property="og:title"')) fail(`${page.relPath}: Missing og:title`);
  if (!html.includes('property="og:description"')) fail(`${page.relPath}: Missing og:description`);
  if (!ogImageMatch) fail(`${page.relPath}: Missing og:image`);
  if (!ogWidthMatch) fail(`${page.relPath}: Missing og:image:width`);
  if (!ogHeightMatch) fail(`${page.relPath}: Missing og:image:height`);
  if (!html.includes('property="og:image:alt"')) fail(`${page.relPath}: Missing og:image:alt`);
  if (!html.includes('property="og:url"')) fail(`${page.relPath}: Missing og:url`);
  if (!html.includes('name="twitter:card"')) fail(`${page.relPath}: Missing twitter:card`);
  if (!html.includes('name="twitter:image:alt"'))
    fail(`${page.relPath}: Missing twitter:image:alt`);

  if (ogImageMatch && ogWidthMatch && ogHeightMatch) {
    const ogRelPath = ogImageMatch[1].replace("https://jonang.in/", "");
    const ogDiskPath = path.join(DIST_DIR, ogRelPath);
    if (!fs.existsSync(ogDiskPath)) {
      fail(`${page.relPath}: og:image file missing in dist/: ${ogRelPath}`);
    } else {
      const meta = await sharp(ogDiskPath).metadata();
      const declaredW = Number(ogWidthMatch[1]);
      const declaredH = Number(ogHeightMatch[1]);
      if (meta.width !== declaredW || meta.height !== declaredH) {
        fail(
          `${page.relPath}: og:image actual dimensions (${meta.width}x${meta.height}) do not match declared (${declaredW}x${declaredH})`
        );
      }
      if ((meta.width ?? 0) < 1200 || (meta.height ?? 0) < 630) {
        fail(`${page.relPath}: og:image (${meta.width}x${meta.height}) is smaller than 1200x630`);
      }
    }
  }

  const ogTypeMatch = html.match(/<meta\s+property=["']og:type["']\s+content=["']([^"']+)["']/i);
  const expectedType = page.expectedOgType ?? "website";
  if (!ogTypeMatch || ogTypeMatch[1] !== expectedType) {
    fail(
      `${page.relPath}: og:type mismatch. Got "${ogTypeMatch?.[1]}", expected "${expectedType}"`
    );
  }

  // H1 & Heading hierarchy checks
  const h1Matches = Array.from(html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi));
  if (h1Matches.length === 0) {
    fail(`${page.relPath}: Missing <h1> tag`);
  } else if (h1Matches.length > 1) {
    fail(`${page.relPath}: Has ${h1Matches.length} <h1> tags (expected exactly 1)`);
  } else {
    const h1Content = h1Matches[0][1].replace(/<[^>]+>/g, "").trim();
    if (!h1Content) {
      fail(`${page.relPath}: <h1> tag is empty`);
    } else {
      if (h1Content.includes("| Jonang Monastery")) {
        fail(`${page.relPath}: <h1> contains site title suffix: "${h1Content}"`);
      }
      if (page.expectedH1Contains && !h1Content.includes(page.expectedH1Contains)) {
        warn(
          `${page.relPath}: <h1> ("${h1Content}") does not contain expected keyword "${page.expectedH1Contains}"`
        );
      }
    }
  }

  const headings = Array.from(html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)).map((m) => ({
    level: Number(m[1]),
    text: m[2]
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 50),
  }));
  for (let i = 1; i < headings.length; i++) {
    if (headings[i].level - headings[i - 1].level > 1) {
      fail(
        `${page.relPath}: Heading level skip H${headings[i - 1].level} ("${headings[i - 1].text}") -> H${headings[i].level} ("${headings[i].text}")`
      );
    }
  }

  // Image alt & dimension checks (Astro minifies alt="" to bare `alt`)
  const imgs = Array.from(html.matchAll(/<img\b([^>]*)>/gi));
  for (const imgMatch of imgs) {
    const attrs = imgMatch[1];
    if (!/\balt(?==|\s|$)/i.test(attrs)) {
      fail(`${page.relPath}: <img> missing alt attribute: <img${attrs.slice(0, 100)}>`);
    }
    if (!/\bwidth=/i.test(attrs) || !/\bheight=/i.test(attrs)) {
      fail(`${page.relPath}: <img> missing width or height attribute: <img${attrs.slice(0, 100)}>`);
    }
  }

  // Schema.org JSON-LD check
  const jsonLdMatch = html.match(
    /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i
  );
  if (!jsonLdMatch) {
    fail(`${page.relPath}: Missing Schema.org JSON-LD block`);
  } else {
    try {
      const parsed = JSON.parse(jsonLdMatch[1]);
      if (parsed["@context"] !== "https://schema.org") {
        fail(`${page.relPath}: JSON-LD @context is not "https://schema.org"`);
      }
      if (!parsed["@graph"] || !Array.isArray(parsed["@graph"])) {
        fail(`${page.relPath}: JSON-LD does not contain a valid @graph array`);
      } else {
        const graph = parsed["@graph"] as Array<Record<string, unknown>>;
        const types = graph.flatMap((item) =>
          Array.isArray(item["@type"]) ? item["@type"] : [item["@type"]]
        );
        if (!types.includes("WebSite")) fail(`${page.relPath}: Schema @graph missing WebSite`);
        if (!types.includes("BuddhistTemple"))
          fail(`${page.relPath}: Schema @graph missing BuddhistTemple`);
        if (!types.includes("WebPage")) fail(`${page.relPath}: Schema @graph missing WebPage`);

        if (page.requireBreadcrumbs) {
          const bc = graph.find((item) => item["@type"] === "BreadcrumbList") as
            { itemListElement?: Array<{ item?: string }> } | undefined;
          if (!bc) {
            fail(`${page.relPath}: Schema @graph missing BreadcrumbList`);
          } else {
            const urls = (bc.itemListElement ?? []).map((el) => el.item);
            if (new Set(urls).size !== urls.length) {
              fail(`${page.relPath}: Duplicate URLs in BreadcrumbList: ${urls.join(" -> ")}`);
            }
          }
        }

        for (const reqType of page.requiredSchemas ?? []) {
          if (!types.includes(reqType)) {
            fail(`${page.relPath}: Schema @graph missing ${reqType}`);
          }
        }

        if (page.relPath === "teachers/index.html") {
          const list = graph.find((item) => item["@type"] === "ItemList") as
            { itemListElement?: unknown[] } | undefined;
          const count = list?.itemListElement?.length ?? 0;
          if (count < 6) {
            fail(
              `${page.relPath}: Teachers ItemList has only ${count} Person items (expected >= 6)`
            );
          }
        }
      }
    } catch (e: unknown) {
      const err = e instanceof Error ? e.message : String(e);
      fail(`${page.relPath}: Failed to parse JSON-LD: ${err}`);
    }
  }

  pass(`${page.relPath}: Passed all on-page metadata, heading, image, and Schema.org checks.`);
}

// 6. Internal link integrity check across dist/
console.log("\n6. Auditing internal link integrity across dist/...");
const allHtmlFiles = walkHtmlFiles(DIST_DIR);
const validRoutes = new Set<string>(["/"]);
for (const file of allHtmlFiles) {
  const rel = path.relative(DIST_DIR, file);
  if (rel === "index.html") continue;
  if (rel.endsWith("/index.html")) {
    validRoutes.add("/" + rel.slice(0, -"/index.html".length));
  } else if (rel.endsWith(".html")) {
    validRoutes.add("/" + rel.slice(0, -".html".length));
  }
}

let brokenLinkCount = 0;
for (const file of allHtmlFiles) {
  const rel = path.relative(DIST_DIR, file);
  const html = fs.readFileSync(file, "utf-8");
  const links = Array.from(html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)).map((m) => m[1]);
  for (const href of links) {
    if (
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#")
    ) {
      continue;
    }
    const [routePart] = href.split("#");
    const norm = routePart === "/" ? "/" : routePart.replace(/\/+$/, "");
    if (!validRoutes.has(norm) && !fs.existsSync(path.join(DIST_DIR, norm.replace(/^\//, "")))) {
      fail(`${rel}: Broken internal link "${href}"`);
      brokenLinkCount++;
    }
  }
}
if (brokenLinkCount === 0) {
  pass(`All internal links verified across ${allHtmlFiles.length} built HTML files.`);
}

console.log("\n==================================================");
console.log(`AUDIT COMPLETE: ${failureCount} error(s), ${warningCount} warning(s).`);
console.log("==================================================");

if (failureCount > 0) {
  process.exit(1);
} else {
  console.log("🎉 All SEO invariants successfully verified!\n");
  process.exit(0);
}
