import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter within the selected scope; international includes all intl:* markets. */
export const MarketGetRadarSnapshot = {
  All: "all",
  UsEquity: "us_equity",
  Crypto: "crypto",
  International: "international",
} as const;
export type MarketGetRadarSnapshot =
  | (typeof MarketGetRadarSnapshot)[keyof typeof MarketGetRadarSnapshot]
  | (string & {});

export const marketGetRadarSnapshotSchema: EnumSchema<MarketGetRadarSnapshot> =
  s.enumOf<MarketGetRadarSnapshot>(MarketGetRadarSnapshot);
