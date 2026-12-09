import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyMetricSchema, type KeyMetric } from "./key-metric.js";
import { quoteSchema, type Quote } from "./quote.js";
import { segmentSchema, type Segment } from "./segment.js";
import { verdictSchema, type Verdict } from "./verdict.js";
import { vsPriorGuidanceSchema, type VsPriorGuidance } from "./vs-prior-guidance.js";

export type Analysis = {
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
  /** Reported figure vs the company's own prior outlook, when available. */
  vsPriorGuidance?: VsPriorGuidance[];
  capitalReturns?: string[];
  balanceSheetCashFlow?: string[];
  drivers?: string[];
  concerns?: string[];
  whatToWatch?: string[];
  quotes?: Quote[];
  /** Several paragraphs of grounded analysis. */
  analysis: string;
  /** What the filing did NOT state, named rather than guessed. */
  missingItems?: string[];
  numbersVerifiedFromDocument?: boolean;
  tableScale?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisSchema: Schema<Analysis> = s.object<Analysis>(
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
    vsPriorGuidance: s.optional(s.array(s.lazy(() => vsPriorGuidanceSchema))),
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
