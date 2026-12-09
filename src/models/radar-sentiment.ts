import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RadarSentiment = {
  value: number;
  usableStories: number;
  coverage: number;
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const radarSentimentSchema: Schema<RadarSentiment> = s.object<RadarSentiment>(
  {
    value: s.float64(),
    usableStories: s.int(),
    coverage: s.float64(),
    reason: s.string(),
    _keysMap: {
      usableStories: "usable_stories",
    },
  },
  { additionalProperties: s.json() },
);
