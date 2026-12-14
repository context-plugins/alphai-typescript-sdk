import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusRadarTickerContext = {
  Available: "available",
  Unsupported: "unsupported",
  Unavailable: "unavailable",
} as const;
export type StatusRadarTickerContext =
  | (typeof StatusRadarTickerContext)[keyof typeof StatusRadarTickerContext]
  | (string & {});

export const statusRadarTickerContextSchema: EnumSchema<StatusRadarTickerContext> =
  s.enumOf<StatusRadarTickerContext>(StatusRadarTickerContext);
