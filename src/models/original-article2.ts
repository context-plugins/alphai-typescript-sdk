import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { topicSchema, type Topic } from "./topic.js";

/** The article as fetched from the source. `raw_text` is intentionally NOT exposed here. */
export type OriginalArticle2 = {
  id?: number;
  uid: string;
  title: string;
  /**
   * Where the article can be read: the publisher's own page. For a PR Newswire release
   * (`source_domain` `prnewswire.com`) it is the release's permanent page on alphai.io with the
   * licensed full text. For a Bloomberg row (`source_domain` `bloomberg.com`) it is the Bloomberg
   * article, readable with a Bloomberg subscription.
   */
  url: string;
  timePublished: Date;
  /**
   * Article authors. On SEC Form 4 rows: every reporting owner of the filing, primary first — a
   * joint filing by a holding vehicle and the person behind it lists both.
   */
  authors?: string[];
  /**
   * AI-generated summary safe to redistribute. On a Bloomberg row it is a one-sentence restatement
   * of the headline feed item, or the attributed headline itself when no restatement passed our
   * checks.
   */
  summary: string;
  bannerImage?: string | null;
  source: string;
  sourceDomain?: string;
  topics?: Topic[];
  tickersSentiment?: Record<string, unknown>[];
  ownershipForm?: unknown;
  /**
   * When AlphAI received the article — NOT its publish time (that is `time_published`). Use it to
   * judge how fresh a pickup is. Do not build "what's new" polling on this field; that is what
   * `sort=ingested` on `/api/news/` and `/api/news/insider/` is for.
   */
  createdAt?: Date;
  /**
   * Last time the stored article row was touched (including internal maintenance). Informational
   * only.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const originalArticle2Properties: s.Shape<OriginalArticle2> = {
  id: s.optional(s.int()),
  uid: s.string(),
  title: s.string(),
  url: s.string(),
  timePublished: s.dateTime(),
  authors: s.optional(s.array(s.string())),
  summary: s.string(),
  bannerImage: s.optionalNullable(s.string()),
  source: s.string(),
  sourceDomain: s.optional(s.string()),
  topics: s.optional(s.array(s.lazy(() => topicSchema))),
  tickersSentiment: s.optional(s.array(s.record(s.string(), s.unknown()))),
  ownershipForm: s.optional(s.unknown()),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
  _keysMap: {
    timePublished: "time_published",
    bannerImage: "banner_image",
    sourceDomain: "source_domain",
    tickersSentiment: "tickers_sentiment",
    ownershipForm: "ownership_form",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const originalArticle2InternalSchema: Schema<OriginalArticle2> = s.object<OriginalArticle2>(
  originalArticle2Properties,
  { additionalProperties: s.json() },
);

export const originalArticle2Schema: Schema<OriginalArticle2> = s.lazySchema(() =>
  s.object<OriginalArticle2>(
    {
      ...originalArticle2Properties,
      uid: s.string().check(s.pattern("^[a-f0-9]{16}$")),
      url: s.string().check(s.url()),
      bannerImage: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
