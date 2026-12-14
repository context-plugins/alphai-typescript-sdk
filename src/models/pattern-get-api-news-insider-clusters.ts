import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PatternGetApiNewsInsiderClusters = {
  OpenMarket: "open_market",
  PlanOrOffering: "plan_or_offering",
  HoldersOnly: "holders_only",
  All: "all",
} as const;
export type PatternGetApiNewsInsiderClusters =
  | (typeof PatternGetApiNewsInsiderClusters)[keyof typeof PatternGetApiNewsInsiderClusters]
  | (string & {});

export const patternGetApiNewsInsiderClustersSchema: EnumSchema<PatternGetApiNewsInsiderClusters> =
  s.enumOf<PatternGetApiNewsInsiderClusters>(PatternGetApiNewsInsiderClusters);
