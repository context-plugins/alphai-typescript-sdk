import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisSchema, type Analysis } from "./analysis.js";
import { sourceType1Schema, type SourceType1 } from "./source-type1.js";

/** One published AlphAI earnings read in a ticker's history. */
export type TickerEarningsReport = {
  /** Article uid; the same read is served inline by /api/news/{uid}/. */
  uid: string;
  timePublished: Date;
  /** The filing's own title. */
  title: string;
  sourceType: SourceType1;
  /**
   * The share class the filing was actually made under, which is not always the one requested —
   * SEC-sourced rows tag one class per issuer, so a GOOGL request carries reads filed under GOOG.
   */
  ticker: string;
  fiscalPeriod: string;
  analysis: Analysis;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tickerEarningsReportSchema: Schema<TickerEarningsReport> = s.object<TickerEarningsReport>(
  {
    uid: s.string(),
    timePublished: s.dateTime(),
    title: s.string(),
    sourceType: sourceType1Schema,
    ticker: s.string(),
    fiscalPeriod: s.string(),
    analysis: analysisSchema,
    _keysMap: {
      timePublished: "time_published",
      sourceType: "source_type",
      fiscalPeriod: "fiscal_period",
    },
  },
  { additionalProperties: s.json() },
);
