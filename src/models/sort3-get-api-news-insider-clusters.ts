import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `recent` (default) — newest `known_at` first; `buyers` — most independent buyers first, ties by
 * value; `value` — largest `total_usd` first, unknown totals last. Cursors are sort-specific.
 */
export const Sort3GetApiNewsInsiderClusters = {
  Recent: "recent",
  Buyers: "buyers",
  Value: "value",
} as const;
export type Sort3GetApiNewsInsiderClusters =
  | (typeof Sort3GetApiNewsInsiderClusters)[keyof typeof Sort3GetApiNewsInsiderClusters]
  | (string & {});

export const sort3GetApiNewsInsiderClustersSchema: EnumSchema<Sort3GetApiNewsInsiderClusters> =
  s.enumOf<Sort3GetApiNewsInsiderClusters>(Sort3GetApiNewsInsiderClusters);
