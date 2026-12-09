import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { briefSignalDtoSchema, type BriefSignalDto } from "./brief-signal-dto.js";

export type BriefEventDto1 = {
  uid: string;
  /**
   * The story this event belongs to, the same key as `story_id` on every news row (the feeds,
   * search, `/api/news/{uid}/`, trending and the MCP tools). Open it with
   * `/api/stories/{story_id}/`. A Form 4 leg stays a separate event and names the story it belongs
   * to. Before 1.63.0 the brief used the uid of the story's current root article, which did not
   * open a story whose root had changed.
   */
  storyId: string;
  title: string;
  summary: string;
  url: string;
  articleUrl: string;
  sourceDomain: string;
  sourceType: string;
  timePublished: Date;
  matchedTickers: string[];
  category: string;
  relevanceScore: number;
  informationNovelty?: number;
  actionability?: string;
  signals?: BriefSignalDto[];
  /** @default false */
  earningsAvailable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const briefEventDto1Schema: Schema<BriefEventDto1> = s.object<BriefEventDto1>(
  {
    uid: s.string(),
    storyId: s.string(),
    title: s.string(),
    summary: s.string(),
    url: s.string(),
    articleUrl: s.string(),
    sourceDomain: s.string(),
    sourceType: s.string(),
    timePublished: s.dateTime(),
    matchedTickers: s.array(s.string()),
    category: s.string(),
    relevanceScore: s.int(),
    informationNovelty: s.optional(s.int()),
    actionability: s.optional(s.string()),
    signals: s.optional(s.array(s.lazy(() => briefSignalDtoSchema))),
    earningsAvailable: s.defaulted(s.boolean(), false),
    _keysMap: {
      storyId: "story_id",
      articleUrl: "article_url",
      sourceDomain: "source_domain",
      sourceType: "source_type",
      timePublished: "time_published",
      matchedTickers: "matched_tickers",
      relevanceScore: "relevance_score",
      informationNovelty: "information_novelty",
      earningsAvailable: "earnings_available",
    },
  },
  { additionalProperties: s.json() },
);
