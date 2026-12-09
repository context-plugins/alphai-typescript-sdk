import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EarningsPreviousRead = {
  /** The period that report covered. */
  fiscalPeriod: string;
  publishedAt: Date;
  /** Our read's verdict on that report. */
  verdict?: string | null;
  guidance?: unknown;
  whatToWatch: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const earningsPreviousReadProperties: s.Shape<EarningsPreviousRead> = {
  fiscalPeriod: s.string(),
  publishedAt: s.dateTime(),
  verdict: s.optionalNullable(s.string()),
  guidance: s.optional(s.unknown()),
  whatToWatch: s.array(s.string()),
  _keysMap: {
    fiscalPeriod: "fiscal_period",
    publishedAt: "published_at",
    whatToWatch: "what_to_watch",
  },
};

export const earningsPreviousReadInternalSchema: Schema<EarningsPreviousRead> =
  s.object<EarningsPreviousRead>(earningsPreviousReadProperties, { additionalProperties: s.json() });

export const earningsPreviousReadSchema: Schema<EarningsPreviousRead> = s.lazySchema(() =>
  s.object<EarningsPreviousRead>(
    {
      ...earningsPreviousReadProperties,
      whatToWatch: s.array(s.string()).check(s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
