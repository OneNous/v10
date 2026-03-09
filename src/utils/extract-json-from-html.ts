/**
 * Extract embedded JSON from HTML (e.g. Shopify product/collection pages).
 * Supports application/ld+json and application/json script blocks.
 */

import { logger } from "@utils/logger";

/** Single extracted JSON block with optional type/id from the script tag */
export interface ExtractedJsonBlock {
  /** Parsed JSON (object or array) */
  data: unknown;
  /** Script type, e.g. "application/ld+json" */
  type?: string;
  /** Script id if present */
  id?: string;
}

/** Result of extracting JSON from HTML */
export interface ExtractJsonFromHtmlResult {
  /** All successfully parsed JSON blocks (ld+json and application/json) */
  blocks: ExtractedJsonBlock[];
  /** Raw text of script blocks that failed to parse (for debugging) */
  parseErrors: Array<{ type?: string; id?: string; snippet: string }>;
}

const LD_JSON_TYPE = "application/ld+json";
const APP_JSON_TYPE = "application/json";

// Match <script type="application/ld+json" ...>...</script> or type="application/json" ...
const SCRIPT_REGEX =
  /<script(?:\s[^>]*)?\s+type\s*=\s*["'](application\/(?:ld\+json|json))["'](?:\s[^>]*)?\s*>([\s\S]*?)<\/script>/gi;

// Capture optional id="..."
const ID_REGEX = /\bid\s*=\s*["']([^"']+)["']/i;

/**
 * Extract all JSON from script tags with type="application/ld+json" or type="application/json".
 * Use this to scrape product schema, ItemList, or other embedded JSON from Holstee/Shopify-style HTML.
 *
 * @param html - Full HTML string (e.g. from fetch or saved page)
 * @returns Parsed JSON blocks and any parse errors
 */
export function extractJsonFromHtml(html: string): ExtractJsonFromHtmlResult {
  const blocks: ExtractedJsonBlock[] = [];
  const parseErrors: ExtractJsonFromHtmlResult["parseErrors"] = [];

  let match: RegExpExecArray | null;
  const re = new RegExp(SCRIPT_REGEX.source, "gi");
  while ((match = re.exec(html)) !== null) {
    const type = (match[1] ?? "").toLowerCase();
    const raw = (match[2] ?? "").trim();
    if (!raw) continue;

    const idMatch = match[0].match(ID_REGEX);
    const id = idMatch?.[1];

    try {
      const data = JSON.parse(raw) as unknown;
      blocks.push({ data, type, id: id ?? undefined });
    } catch (e) {
      logger.warn("extractJsonFromHtml: failed to parse script", {
        type,
        id,
        error: e,
      });
      parseErrors.push({
        type,
        id: id ?? undefined,
        snippet: raw.slice(0, 200) + (raw.length > 200 ? "…" : ""),
      });
    }
  }

  return { blocks, parseErrors };
}

/**
 * Get only application/ld+json blocks (for Product, ItemList, etc.).
 */
export function extractLdJsonFromHtml(html: string): unknown[] {
  const { blocks } = extractJsonFromHtml(html);
  return blocks.filter((b) => b.type === LD_JSON_TYPE).map((b) => b.data);
}

/**
 * Get only application/json blocks (e.g. product JSON in some themes).
 */
export function extractAppJsonFromHtml(html: string): ExtractedJsonBlock[] {
  const { blocks } = extractJsonFromHtml(html);
  return blocks.filter((b) => b.type === APP_JSON_TYPE);
}
