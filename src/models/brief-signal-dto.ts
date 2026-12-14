import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sentimentBriefSignalDtoSchema,
  type SentimentBriefSignalDto,
} from "./unions/sentiment-brief-signal-dto.js";

export type BriefSignalDto = {
  ticker: string;
  sentiment?: SentimentBriefSignalDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const briefSignalDtoSchema: Schema<BriefSignalDto> = s.object<BriefSignalDto>(
  {
    ticker: s.string(),
    sentiment: s.optional(s.lazy(() => sentimentBriefSignalDtoSchema)),
  },
  { additionalProperties: s.json() },
);
