import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * market scans all tickers without a tier ticker cap. watchlist requires authentication and reads
 * only the caller's existing saved symbols, matched exactly. An empty list returns no results.
 * Existing watchlist entitlements apply (default Free 10, Basic/Pro unlimited); no separate Radar
 * allowance.
 */
export const ScopeGetRadarSnapshot = {
  Market: "market",
  Watchlist: "watchlist",
} as const;
export type ScopeGetRadarSnapshot =
  | (typeof ScopeGetRadarSnapshot)[keyof typeof ScopeGetRadarSnapshot]
  | (string & {});

export const scopeGetRadarSnapshotSchema: EnumSchema<ScopeGetRadarSnapshot> =
  s.enumOf<ScopeGetRadarSnapshot>(ScopeGetRadarSnapshot);
