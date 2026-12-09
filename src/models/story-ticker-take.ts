import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sentimentSchema, type Sentiment } from "./sentiment.js";

export type StoryTickerTake = {
  ticker: string;
  impact: Sentiment;
  /** One line on why. */
  note: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storyTickerTakeSchema: Schema<StoryTickerTake> = s.object<StoryTickerTake>(
  {
    ticker: s.string(),
    impact: sentimentSchema,
    note: s.string(),
  },
  { additionalProperties: s.json() },
);
