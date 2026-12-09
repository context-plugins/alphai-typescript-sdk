import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * all, positive (>0.15), negative (<-0.15), mixed (inclusive -0.15 through 0.15). Null metrics
 * match only all.
 */
export const Sentiment1GetRadarSnapshot = {
  All: "all",
  Positive: "positive",
  Negative: "negative",
  Mixed: "mixed",
} as const;
export type Sentiment1GetRadarSnapshot =
  | (typeof Sentiment1GetRadarSnapshot)[keyof typeof Sentiment1GetRadarSnapshot]
  | (string & {});

export const sentiment1GetRadarSnapshotSchema: EnumSchema<Sentiment1GetRadarSnapshot> =
  s.enumOf<Sentiment1GetRadarSnapshot>(Sentiment1GetRadarSnapshot);
