import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ReasonRadarSentiment = string;

export const reasonRadarSentimentSchema: Schema<ReasonRadarSentiment> = s.of<ReasonRadarSentiment>(
  s.union([s.string()]),
);
