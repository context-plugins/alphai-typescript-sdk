import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusRadarContextSummary = {
  Available: "available",
  Unavailable: "unavailable",
} as const;
export type StatusRadarContextSummary =
  | (typeof StatusRadarContextSummary)[keyof typeof StatusRadarContextSummary]
  | (string & {});

export const statusRadarContextSummarySchema: EnumSchema<StatusRadarContextSummary> =
  s.enumOf<StatusRadarContextSummary>(StatusRadarContextSummary);
