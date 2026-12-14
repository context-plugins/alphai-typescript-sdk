import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type SentimentBriefSignalDto = string;

export const sentimentBriefSignalDtoSchema: Schema<SentimentBriefSignalDto> = s.of<SentimentBriefSignalDto>(
  s.union([s.string()]),
);
