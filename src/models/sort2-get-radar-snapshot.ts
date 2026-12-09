import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * score, stories (total), model_stories, sentiment or sentiment_change (current minus prior
 * window). Missing values last; ties use total story count then ticker.
 */
export const Sort2GetRadarSnapshot = {
  Score: "score",
  Stories: "stories",
  ModelStories: "model_stories",
  Sentiment: "sentiment",
  SentimentChange: "sentiment_change",
} as const;
export type Sort2GetRadarSnapshot =
  | (typeof Sort2GetRadarSnapshot)[keyof typeof Sort2GetRadarSnapshot]
  | (string & {});

export const sort2GetRadarSnapshotSchema: EnumSchema<Sort2GetRadarSnapshot> =
  s.enumOf<Sort2GetRadarSnapshot>(Sort2GetRadarSnapshot);
