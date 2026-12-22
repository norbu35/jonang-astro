#!/usr/bin/env tsx
/** Live aggregate analytics. Never treat telemetry uploads as pageviews. */
import { existsSync, writeFileSync } from "node:fs";
if (existsSync(".env")) process.loadEnvFile(".env");
const token = process.env.AXIOM_QUERY_TOKEN || process.env.AXIOM_TOKEN;
const dataset = process.env.AXIOM_DATASET || "jonang-telemetry";
if (!/^[\w-]+$/.test(dataset)) throw new Error("Invalid AXIOM_DATASET");
const days = Math.max(1, Math.min(90, Number(process.env.TELEMETRY_DAYS) || 7));
const base = `['${dataset}'] | where _time >= ago(${days}d) | where schema_version == "2.0" | where automated != true`;
const pageviews = `${base} | where kind == "page_view"`;
const normPath = `iff(pathname == "/", "/", trim_end("/", pathname))`;
const queries: Record<string, string> = {
  "Daily traffic (daily identifiers are not persistent people)": `${pageviews} | summarize pageviews=dcount(pageViewId), sessions=dcount(session), daily_identifiers=dcountif(visitor, isnotempty(visitor)) by bin(_time, 1d) | sort by _time asc`,
  "Traffic by release": `${pageviews} | summarize pageviews=dcount(pageViewId), sessions=dcount(session), first=min(_time), last=max(_time) by release=tostring(release) | sort by first asc`,
  "Popular pages (normalized paths)": `${pageviews} | extend path=${normPath} | summarize pageviews=dcount(pageViewId), sessions=dcount(session) by path | sort by pageviews desc`,
  "404 Not Found hits": `${base} | where kind == "not_found" | summarize hits=dcount(id), sessions=dcount(session) by pathname, referrer | sort by hits desc | limit 25`,
  "Countries (rollup)": `${pageviews} | summarize pageviews=dcount(pageViewId), sessions=dcount(session) by country=tostring(['geo.country.code']) | sort by pageviews desc | limit 25`,
  "Countries and regions": `${pageviews} | summarize pageviews=dcount(pageViewId), sessions=dcount(session) by country=tostring(['geo.country.code']), region=tostring(['geo.subdivision.name']) | sort by pageviews desc | limit 30`,
  "Referral sources": `${pageviews} | summarize pageviews=dcount(pageViewId), sessions=dcount(session) by referrer | sort by pageviews desc`,
  Campaigns: `${pageviews} | where isnotempty(['campaign.utm_source']) | summarize pageviews=dcount(pageViewId) by source=tostring(['campaign.utm_source']), medium=tostring(['campaign.utm_medium']), campaign=tostring(['campaign.utm_campaign'])`,
  "Browser, device and language": `${pageviews} | summarize pageviews=dcount(pageViewId) by browser=tostring(['client.browser']), device=tostring(['client.device']), language=tostring(['client.language']), viewport=tostring(['client.viewport'])`,
  "Reading engagement and scroll performance": `${base} | where kind == "engagement" | extend path=${normPath} | summarize active_ms=max(todouble(['engagement.engagedMs'])), depth=max(todouble(['engagement.maxScrollPercent'])), long_tasks=max(todouble(['engagement.longTasks'])), blocking_ms=max(todouble(['engagement.totalBlockingMs'])) by pageViewId, path | summarize page_samples=count(), engaged_samples=countif(active_ms >= 3000), avg_active_seconds=avg(active_ms)/1000, avg_depth=avg(depth), p75_blocking_ms=percentile(blocking_ms, 75) by path | sort by page_samples desc`,
  "Actions and navigation journeys (click intent, not completed donations)": `${base} | where kind == "event" | extend path=${normPath} | summarize actions=dcount(id), sessions=dcount(session) by action=tostring(['event.name']), path, destination=tostring(['event.data.destination']), section=tostring(['event.data.section']) | sort by actions desc`,
  "Document Web Vitals by route": `${base} | where kind == "vital" | extend path=${normPath} | summarize value=max(todouble(['metric.value'])) by documentId, path, metric_name=tostring(['metric.name']), metric_id=tostring(['metric.metricId']) | summarize samples=count(), p50=percentile(value, 50), p75=percentile(value, 75), p95=percentile(value, 95) by path, metric_name`,
  "Document Web Vitals by country & release": `${base} | where kind == "vital" | where tostring(['metric.name']) in ("ttfb", "fcp", "lcp") | summarize value=max(todouble(['metric.value'])) by documentId, country=tostring(['geo.country.code']), release=tostring(release), nav=tostring(['metric.navigationType']), metric_name=tostring(['metric.name']) | summarize samples=count(), p50=percentile(value, 50), p75=percentile(value, 75) by country, release, nav, metric_name | sort by samples desc | limit 30`,
  "Runtime/resource errors": `${base} | where kind == "error" | mv-expand errors | summarize records=dcount(id) by pathname, release=tostring(release), country=tostring(['geo.country.code']), error_type=tostring(errors.type), tag=tostring(errors.tag), rel=tostring(errors.rel), message=tostring(errors.message) | sort by records desc | limit 30`,
  "Font health breakdown": `${base} | where kind == "font_health" | extend path=${normPath} | summarize pages=dcount(pageViewId) by path, status=tostring(['fontHealth.status']), jomolhari=tobool(['fontHealth.jomolhariLoaded']), monlamBodyig=tobool(['fontHealth.monlamBodyigLoaded']), monlamUni=tobool(['fontHealth.monlamUniLoaded']), noto=tobool(['fontHealth.notoSerifTibetanLoaded']) | sort by pages desc | limit 40`,
  "Font health missing families": `${base} | where kind == "font_health" and tostring(['fontHealth.status']) == "degraded" | extend path=${normPath} | mv-expand ['fontHealth.missingFamilies'] | summarize pages=dcount(pageViewId) by path, missing=tostring(['fontHealth.missingFamilies']) | sort by pages desc | limit 30`,
  "Legacy ingestion (uploads, not pageviews)": `['${dataset}'] | where _time >= ago(${days}d) | where schema_version == "1.0" | summarize uploads=count(), sessions=dcount(session)`,
};
async function main() {
  if (!token) {
    console.error(
      "Live analytics unavailable: set AXIOM_QUERY_TOKEN with read access and AXIOM_DATASET in your local environment or .env. Keep the production AXIOM_TOKEN ingest-only. No visitor totals have been inferred."
    );
    process.exitCode = 1;
    return;
  }
  const results = [];
  for (const [name, apl] of Object.entries(queries)) {
    const response = await fetch("https://api.axiom.co/v1/datasets/_apl?format=tabular", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        apl,
        startTime: new Date(Date.now() - days * 86400000).toISOString(),
        endTime: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      let detail = errorText.slice(0, 200);
      try {
        const parsed = JSON.parse(errorText) as { message?: string };
        if (parsed.message) detail = parsed.message.split("\n")[0];
      } catch {
        /* Keep truncated plain text error body when non-JSON. */
      }
      if (response.status === 400 && detail.includes("invalid field")) {
        console.warn(`\n${name}: skipped (HTTP 400: ${detail} — no matching records ingested yet)`);
        continue;
      }
      console.error(
        `Axiom query "${name}" failed: HTTP ${response.status}${detail ? ` (${detail})` : ""}. Check dataset access for the query token.`
      );
      process.exitCode = 1;
      return;
    }
    const data = await response.json();
    console.log(`\n${name}\n${JSON.stringify(data, null, 2)}`);
    results.push({ name, data });
  }
  if (process.env.TELEMETRY_REPORT_PATH)
    writeFileSync(
      process.env.TELEMETRY_REPORT_PATH,
      JSON.stringify({ generated: new Date().toISOString(), days, results }, null, 2)
    );
}
await main();
