import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  reasonRadarTickerContextSchema,
  type ReasonRadarTickerContext,
} from "../reason-radar-ticker-context.js";

export type ReasonRadarTickerContextAnyOf = ReasonRadarTickerContext;

export const reasonRadarTickerContextAnyOfSchema: Schema<ReasonRadarTickerContextAnyOf> =
  s.of<ReasonRadarTickerContextAnyOf>(s.union([s.lazy(() => reasonRadarTickerContextSchema)]));
