import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The summary's read of the event for this ticker — an editorial call, not a price label. */
export const Sentiment = {
  Positive: "positive",
  Neutral: "neutral",
  Negative: "negative",
} as const;
export type Sentiment = (typeof Sentiment)[keyof typeof Sentiment] | (string & {});

export const sentimentSchema: EnumSchema<Sentiment> = s.enumOf<Sentiment>(Sentiment);
