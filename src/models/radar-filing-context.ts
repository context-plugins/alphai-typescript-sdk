import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formSchema, type Form } from "./form.js";
import { kindSchema, type Kind } from "./kind.js";

export type RadarFilingContext = {
  form: Form;
  accessionNumber: string;
  filedAt: Date;
  observedAt: Date;
  secUrl: string;
  newsUid: string;
  /** Article title frozen at the context cutoff. */
  newsTitle?: string;
  /** Article publication time for its AlphAI URL. */
  newsPublished?: Date;
  /**
   * An enriched article existed before the context cutoff. False on older snapshots without
   * metadata.
   *
   * @default false
   */
  hasArticle?: boolean;
  items?: string[];
  primaryItem?: string;
  eventDate?: string;
  kind?: Kind;
  periodLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const radarFilingContextSchema: Schema<RadarFilingContext> = s.object<RadarFilingContext>(
  {
    form: formSchema,
    accessionNumber: s.string(),
    filedAt: s.dateTime(),
    observedAt: s.dateTime(),
    secUrl: s.string(),
    newsUid: s.string(),
    newsTitle: s.optional(s.string()),
    newsPublished: s.optional(s.dateTime()),
    hasArticle: s.defaulted(s.boolean(), false),
    items: s.optional(s.array(s.string())),
    primaryItem: s.optional(s.string()),
    eventDate: s.optional(s.dateOnly()),
    kind: s.optional(s.lazy(() => kindSchema)),
    periodLabel: s.optional(s.string()),
    _keysMap: {
      accessionNumber: "accession_number",
      filedAt: "filed_at",
      observedAt: "observed_at",
      secUrl: "sec_url",
      newsUid: "news_uid",
      newsTitle: "news_title",
      newsPublished: "news_published",
      hasArticle: "has_article",
      primaryItem: "primary_item",
      eventDate: "event_date",
      periodLabel: "period_label",
    },
  },
  { additionalProperties: s.json() },
);
