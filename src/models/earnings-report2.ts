import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyMetricSchema, type KeyMetric } from "./key-metric.js";
import { quoteSchema, type Quote } from "./quote.js";
import { segmentSchema, type Segment } from "./segment.js";
import { verdictSchema, type Verdict } from "./verdict.js";
import { vsPriorGuidance1Schema, type VsPriorGuidance1 } from "./vs-prior-guidance1.js";

/**
 * AlphAI's own structured analysis of an earnings release (SEC Form 8-K item 2.02, or Form 6-K for
 * a foreign private issuer — half-year and full-year periods, IFRS and non-USD figures copied as
 * reported), written by an LLM. Every figure is checked against the filing text before storage (the
 * guided figures in `vs_prior_guidance` against the company's previous filing). A `key_metrics` or
 * `segments` row holding a figure the filing does not print, or a `key_metrics` row whose value,
 * prior period and printed change do not add up, is dropped. If a figure elsewhere in the read
 * still cannot be matched after a second attempt, the read is published with
 * `numbers_verified_from_document: false`. A figure in the metrics or the narrative can still be
 * misread. Consensus estimates and price targets are omitted because they are not in the filing.
 * MCP `alphai_article` returns the structured read; connector `fetch` includes its metrics,
 * comparisons, segments, guidance and limitations in the citation-ready `text` when a completed
 * read exists.
 */
export type EarningsReport2 = {
  company: string;
  ticker: string;
  fiscalPeriod: string;
  periodEnd?: string | null;
  headline: string;
  verdict: Verdict;
  verdictReason?: string;
  keyMetrics: KeyMetric[];
  segments?: Segment[];
  guidance?: unknown;
  /**
   * The company's own guidance from its previous earnings release, as AlphAI read it, set against
   * the figure this release reports for the same metric and period. Filled when the previous
   * outlook covered the period this release reports (a quarter, or the full year in a
   * fourth-quarter or annual release); an annual outlook in a quarterly release is not compared.
   * `actual` is a value of this read's own `key_metrics` or `segments`; `prior_guidance` was
   * checked against the previous filing when that read was published.
   */
  vsPriorGuidance?: VsPriorGuidance1[];
  capitalReturns?: string[];
  balanceSheetCashFlow?: string[];
  drivers?: string[];
  concerns?: string[];
  whatToWatch?: string[];
  quotes?: Quote[];
  /** Several paragraphs of grounded analysis. */
  analysis: string;
  /**
   * What the filing did NOT state, named rather than guessed. When the company's previous outlook
   * was found but held nothing for this period, one item says so.
   */
  missingItems?: string[];
  /**
   * False when, after a second attempt, the read still holds a figure or a unit that could not be
   * matched to the filing text, or the model itself reported one it could not confirm. Check such a
   * read against the filing. True means the read passed the check, which allows one unmatched
   * figure in the narrative of a first attempt; it does not mean each figure was read correctly.
   */
  numbersVerifiedFromDocument?: boolean;
  tableScale?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const earningsReport2Schema: Schema<EarningsReport2> = s.object<EarningsReport2>(
  {
    company: s.string(),
    ticker: s.string(),
    fiscalPeriod: s.string(),
    periodEnd: s.optionalNullable(s.string()),
    headline: s.string(),
    verdict: verdictSchema,
    verdictReason: s.optional(s.string()),
    keyMetrics: s.array(s.lazy(() => keyMetricSchema)),
    segments: s.optional(s.array(s.lazy(() => segmentSchema))),
    guidance: s.optional(s.unknown()),
    vsPriorGuidance: s.optional(s.array(s.lazy(() => vsPriorGuidance1Schema))),
    capitalReturns: s.optional(s.array(s.string())),
    balanceSheetCashFlow: s.optional(s.array(s.string())),
    drivers: s.optional(s.array(s.string())),
    concerns: s.optional(s.array(s.string())),
    whatToWatch: s.optional(s.array(s.string())),
    quotes: s.optional(s.array(s.lazy(() => quoteSchema))),
    analysis: s.string(),
    missingItems: s.optional(s.array(s.string())),
    numbersVerifiedFromDocument: s.optional(s.boolean()),
    tableScale: s.optional(s.unknown()),
    _keysMap: {
      fiscalPeriod: "fiscal_period",
      periodEnd: "period_end",
      verdictReason: "verdict_reason",
      keyMetrics: "key_metrics",
      vsPriorGuidance: "vs_prior_guidance",
      capitalReturns: "capital_returns",
      balanceSheetCashFlow: "balance_sheet_cash_flow",
      whatToWatch: "what_to_watch",
      missingItems: "missing_items",
      numbersVerifiedFromDocument: "numbers_verified_from_document",
      tableScale: "table_scale",
    },
  },
  { additionalProperties: s.json() },
);
