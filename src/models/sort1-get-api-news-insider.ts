import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `published` (default) is the reverse-chronological feed. `ingested` is delta-polling mode, with
 * the same contract as on `/api/news/`: rows in the order they became available, ascending,
 * `next_cursor` always returned (empty `results` = caught up), and all other filters applied
 * unchanged. Prefer it for watching insider activity — a Form 4 is filed days after the trade it
 * reports, so a new event routinely lands below the newest page of the publish-ordered feed and a
 * poller reading only the head misses it. Cursors are mode-specific: a cursor is only valid with
 * the sort mode that issued it (a mismatch returns 400).
 */
export const Sort1GetApiNewsInsider = {
  Published: "published",
  Ingested: "ingested",
} as const;
export type Sort1GetApiNewsInsider =
  | (typeof Sort1GetApiNewsInsider)[keyof typeof Sort1GetApiNewsInsider]
  | (string & {});

export const sort1GetApiNewsInsiderSchema: EnumSchema<Sort1GetApiNewsInsider> =
  s.enumOf<Sort1GetApiNewsInsider>(Sort1GetApiNewsInsider);
