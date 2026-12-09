import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `published` (default) is the reverse-chronological feed. `ingested` is delta-polling mode: rows
 * in the order they became available, ascending, with `next_cursor` always returned (empty
 * `results` = caught up) — see the endpoint description. All other filters apply unchanged in both
 * modes. Cursors are mode-specific: a cursor is only valid with the sort mode that issued it (a
 * mismatch returns 400).
 */
export const Sort1GetApiNews = {
  Published: "published",
  Ingested: "ingested",
} as const;
export type Sort1GetApiNews = (typeof Sort1GetApiNews)[keyof typeof Sort1GetApiNews] | (string & {});

export const sort1GetApiNewsSchema: EnumSchema<Sort1GetApiNews> = s.enumOf<Sort1GetApiNews>(Sort1GetApiNews);
