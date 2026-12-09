import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type EarningsCalendarItem = {
  ticker: string;
  /**
   * Sorted supported listings of this issuer, including ticker. Independent of the ticker filter;
   * use these to match watchlist entries and deduplicate a report across batches.
   * report_read.ticker still identifies the listing holding the read.
   */
  listings: string[];
  company: string;
  sector?: string | null;
  /**
   * New York market day: the date the source holds or, once we hold a read of the report, the day
   * its filing landed.
   */
  reportDate: string;
  session?: unknown;
  status: Status;
  /** SEC acceptance time of the filing, once it has landed. */
  reportedAt?: Date | null;
  previousRead?: unknown;
  reportRead?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const earningsCalendarItemProperties: s.Shape<EarningsCalendarItem> = {
  ticker: s.string(),
  listings: s.array(s.string()),
  company: s.string(),
  sector: s.optionalNullable(s.string()),
  reportDate: s.dateOnly(),
  session: s.optional(s.unknown()),
  status: statusSchema,
  reportedAt: s.optionalNullable(s.dateTime()),
  previousRead: s.optional(s.unknown()),
  reportRead: s.optional(s.unknown()),
  _keysMap: {
    reportDate: "report_date",
    reportedAt: "reported_at",
    previousRead: "previous_read",
    reportRead: "report_read",
  },
};

export const earningsCalendarItemInternalSchema: Schema<EarningsCalendarItem> =
  s.object<EarningsCalendarItem>(earningsCalendarItemProperties, { additionalProperties: s.json() });

export const earningsCalendarItemSchema: Schema<EarningsCalendarItem> = s.lazySchema(() =>
  s.object<EarningsCalendarItem>(
    {
      ...earningsCalendarItemProperties,
      listings: s.array(s.string()).check(s.minLength(1), s.uniqueItems()),
    },
    { additionalProperties: s.json() },
  ),
);
