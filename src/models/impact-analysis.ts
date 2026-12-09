import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importanceSchema, type Importance } from "./importance.js";
import { sentimentSchema, type Sentiment } from "./sentiment.js";

export type ImpactAnalysis = {
  summary?: string;
  /** The summary's read of the event for this ticker — an editorial call, not a price label. */
  sentiment?: Sentiment;
  priceImpactPrediction?: string;
  confidence?: Importance;
  reasoning?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const impactAnalysisSchema: Schema<ImpactAnalysis> = s.object<ImpactAnalysis>(
  {
    summary: s.optional(s.string()),
    sentiment: s.optional(s.lazy(() => sentimentSchema)),
    priceImpactPrediction: s.optional(s.string()),
    confidence: s.optional(s.lazy(() => importanceSchema)),
    reasoning: s.optional(s.string()),
    _keysMap: {
      priceImpactPrediction: "price_impact_prediction",
    },
  },
  { additionalProperties: s.json() },
);
