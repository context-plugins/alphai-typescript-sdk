import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EarningsReportRead = {
  /** Article uid of the filing. */
  uid: string;
  /** The listing the read is filed under; `/api/symbols/{ticker}/earnings/` holds it. */
  ticker: string;
  /** The period the report covers. */
  fiscalPeriod: string;
  publishedAt: Date;
  /** Our read's verdict on the report. */
  verdict?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const earningsReportReadSchema: Schema<EarningsReportRead> = s.object<EarningsReportRead>(
  {
    uid: s.string(),
    ticker: s.string(),
    fiscalPeriod: s.string(),
    publishedAt: s.dateTime(),
    verdict: s.optionalNullable(s.string()),
    _keysMap: {
      fiscalPeriod: "fiscal_period",
      publishedAt: "published_at",
    },
  },
  { additionalProperties: s.json() },
);
