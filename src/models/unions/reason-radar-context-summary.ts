import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  reasonAlphAiRestRadarApiSchema,
  type ReasonAlphAiRestRadarApi,
} from "../reason-alph-ai-rest-radar-api.js";

export type ReasonRadarContextSummary = ReasonAlphAiRestRadarApi;

export const reasonRadarContextSummarySchema: Schema<ReasonRadarContextSummary> =
  s.of<ReasonRadarContextSummary>(s.union([s.lazy(() => reasonAlphAiRestRadarApiSchema)]));
