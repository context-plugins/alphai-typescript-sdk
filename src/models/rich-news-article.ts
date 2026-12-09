import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enrichedArticleInternalSchema,
  enrichedArticleSchema,
  type EnrichedArticle,
} from "./enriched-article.js";
import { originalInternalSchema, originalSchema, type Original } from "./original.js";

export type RichNewsArticle = {
  original: Original;
  enrichment: EnrichedArticle;
  searchMatch?: unknown;
  earnings?: unknown;
  /**
   * The story this article belongs to: a permanent key, the same value for a given story on every
   * surface (`/api/news/`, search, trending, the MCP tools and `/api/stories/`) and across calls.
   * Filled on every row of `/api/news/` and `/api/news/search/` since 1.49.0, and always on
   * `/api/news/trending/`; a lone article is a story of one and names itself. The value is the
   * `uid` of the story's first root article and does not change when a stronger copy later takes
   * the root over or two stories merge (before 1.49.0 it followed the live root and could move
   * once). Resolve it with `/api/stories/{story_id}/`: `found` is a story summarised from two or
   * more publishers, `not_a_story` means one publisher carried the event (`/api/news/{uid}/` has
   * the article), `merged` names the surviving story. `/api/news/{uid}/` carries it too; null only
   * on `/api/news/{uid}/related/`. The `sources_count` / `sources` pair stays collapse-only.
   */
  storyId?: string | null;
  /**
   * Story-collapsed responses only. Number of distinct outlets (source domains) covering this
   * story; the same outlet running it more than once counts once. Most stories are carried by a
   * single outlet, so this is usually 1. Treat a value above 1 as the signal, not the number
   * itself. May exceed the length of `sources`, which is capped at 10. `null` in the default feed.
   */
  sourcesCount?: number | null;
  /**
   * Story-collapsed responses only. Distinct source domains covering this story, in
   * first-appearance order, capped at 10. `null` in the default feed.
   */
  sources?: string[] | null;
  insider?: unknown;
  filing?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const richNewsArticleProperties: s.Shape<RichNewsArticle> = {
  original: originalInternalSchema,
  enrichment: enrichedArticleInternalSchema,
  searchMatch: s.optional(s.unknown()),
  earnings: s.optional(s.unknown()),
  storyId: s.optionalNullable(s.string()),
  sourcesCount: s.optionalNullable(s.int()),
  sources: s.optionalNullable(s.array(s.string())),
  insider: s.optional(s.unknown()),
  filing: s.optional(s.unknown()),
  _keysMap: {
    searchMatch: "search_match",
    storyId: "story_id",
    sourcesCount: "sources_count",
  },
};

export const richNewsArticleInternalSchema: Schema<RichNewsArticle> = s.object<RichNewsArticle>(
  richNewsArticleProperties,
  { additionalProperties: s.json() },
);

export const richNewsArticleSchema: Schema<RichNewsArticle> = s.lazySchema(() =>
  s.object<RichNewsArticle>(
    {
      ...richNewsArticleProperties,
      original: originalSchema,
      enrichment: enrichedArticleSchema,
    },
    { additionalProperties: s.json() },
  ),
);
