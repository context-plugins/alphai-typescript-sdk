import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `open_market` (default), `plan_or_offering`, `holders_only`, or `all`. Insiders taking a $70M IPO
 * allocation is an event too; it is labeled, not hidden, when you ask for it.
 */
export const Pattern1GetApiNewsInsiderClusters = {
  OpenMarket: "open_market",
  PlanOrOffering: "plan_or_offering",
  HoldersOnly: "holders_only",
  All: "all",
} as const;
export type Pattern1GetApiNewsInsiderClusters =
  | (typeof Pattern1GetApiNewsInsiderClusters)[keyof typeof Pattern1GetApiNewsInsiderClusters]
  | (string & {});

export const pattern1GetApiNewsInsiderClustersSchema: EnumSchema<Pattern1GetApiNewsInsiderClusters> =
  s.enumOf<Pattern1GetApiNewsInsiderClusters>(Pattern1GetApiNewsInsiderClusters);
