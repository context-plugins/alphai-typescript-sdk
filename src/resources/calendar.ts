import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { calendarEventsInternalSchema, type CalendarEvents } from "../models/calendar-events.js";
import {
  countryGetApiCalendarSchema,
  type CountryGetApiCalendar,
} from "../models/country-get-api-calendar.js";
import {
  detailGetApiCalendarEarningsSchema,
  type DetailGetApiCalendarEarnings,
} from "../models/detail-get-api-calendar-earnings.js";
import { earningsCalendarInternalSchema, type EarningsCalendar } from "../models/earnings-calendar.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  importanceGetApiCalendarSchema,
  type ImportanceGetApiCalendar,
} from "../models/importance-get-api-calendar.js";
import type { Servers } from "../servers.js";

/**
 * Scheduled US macro releases (FOMC, CPI, jobs, GDP, PCE…).
 */
export class Calendar {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * getApiCalendar
   *
   * @remarks
   * The official forward schedule of US macro releases: FOMC decisions (with SEP and
   * press-conference markers) and minutes, CPI, PPI, the jobs report (nonfarm payrolls), GDP
   * estimates (advance/second/third), PCE, advance retail sales, weekly jobless claims and JOLTS —
   * sourced from the agencies' own schedule pages (Fed, BLS, BEA, Census, DOL).
   *
   * Each occurrence carries a stable `uid` (`US-CPI-2026-07`) that survives reschedules: a moved
   * release keeps its identity, updates `scheduled_at` and reports `schedule_status`. `phase` says
   * only whether the scheduled moment has passed (`upcoming`/`elapsed`) — it deliberately does not
   * claim the agency actually published. Pair the calendar with `/api/news/macro/` to read what a
   * release meant once it's out.
   *
   * The window is `[from_date, to_date)` — from inclusive, to exclusive; date-only values mean UTC
   * midnight; defaults are today (UTC) → +7 days; the span is capped at 400 days. No pagination: a
   * full year of every series is ~250 rows (hard cap 500), ordered by `scheduled_at` ascending.
   * Cancelled and postponed occurrences stay in the response with their `schedule_status`.
   *
   * @returns Occurrences within the window, `scheduled_at` ascending.
   *
   * @throws {@link Calendar.GetApiCalendarError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiCalendar(
    request: Calendar.GetApiCalendarRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CalendarEvents, Calendar.GetApiCalendarError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/calendar/"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [
          { name: "from_date", value: request.fromDate, schema: s.optional(s.string()) },
          { name: "to_date", value: request.toDate, schema: s.optional(s.string()) },
          { name: "event_key", value: request.eventKey, schema: s.optional(s.string()) },
          {
            name: "importance",
            value: request.importance,
            schema: s.optional(s.lazy(() => importanceGetApiCalendarSchema)),
          },
          {
            name: "country",
            value: request.country,
            schema: s.optional(s.lazy(() => countryGetApiCalendarSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: calendarEventsInternalSchema },
        errorFactory: Calendar.GetApiCalendarError,
      },
      options,
    );
  }

  /**
   * getApiCalendarEarnings
   *
   * @remarks
   * Companies with an upcoming report date, by day. Only dates the source marks as confirmed are
   * listed; estimates are left out, so later days fill in as companies announce, and a company
   * missing here may still report. Covers large and actively followed companies, not every listing.
   *
   * Today and the 7 days before it also list the companies whose report we read, on the day the
   * filing landed, with `status` `reported`. Set `from_date` to reach them; the default window
   * starts today. A company can appear on a past day and on a later date when the source still
   * holds that date.
   *
   * One row per company on a day, share classes included. Rows are ordered by day, then by how much
   * recent news the company drew. There is no pagination: the window and the calendar's own size
   * bound the response.
   *
   * `report_date` is a New York market day. `session` is the expected session when the source
   * states one, never an exact time. `status` turns to `reported` once the company's SEC filing
   * lands, which can be up to two days before `report_date`; `reported_at` is then that filing's
   * acceptance time. A company outside SEC filings (a foreign local listing) stays `scheduled`.
   *
   * `detail=full` adds `previous_read`: the company's own guidance and what to watch, from our AI
   * read of its previous report. It is not an analyst estimate. It also adds `report_read`, the
   * uid, listing, period and verdict of our read of the report the row is about. Use
   * `/api/symbols/{ticker}/earnings/` for the reads themselves and `/api/calendar/` for macro
   * releases.
   *
   * @returns Companies reporting, or having reported, in the window.
   *
   * @throws {@link Calendar.GetApiCalendarEarningsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiCalendarEarnings(
    request: Calendar.GetApiCalendarEarningsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EarningsCalendar, Calendar.GetApiCalendarEarningsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/calendar/earnings/"),
        auth: this.#auth.apiKey,
        pathParams: [],
        query: [
          { name: "from_date", value: request.fromDate, schema: s.optional(s.dateOnly()) },
          { name: "to_date", value: request.toDate, schema: s.optional(s.dateOnly()) },
          { name: "ticker", value: request.ticker, schema: s.optional(s.string()) },
          { name: "sector", value: request.sector, schema: s.optional(s.string()) },
          {
            name: "detail",
            value: request.detail,
            schema: s.optional(s.lazy(() => detailGetApiCalendarEarningsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: earningsCalendarInternalSchema },
        errorFactory: Calendar.GetApiCalendarEarningsError,
      },
      options,
    );
  }
}

export namespace Calendar {
  export type GetApiCalendarRequest = {
    /**
     * Window start, inclusive. `YYYY-MM-DD` (UTC midnight) or an ISO datetime (naive = UTC).
     * Default: today, UTC midnight.
     */
    fromDate?: string;
    /**
     * Window end, exclusive. Same formats. Default `from_date` + 7 days; span capped at 400 days.
     */
    toDate?: string;
    /** Narrow to specific series, comma-separated. Unknown keys return 400. */
    eventKey?: string;
    /** Narrow by importance tier. */
    importance?: ImportanceGetApiCalendar;
    /** v1 covers US releases only. */
    country?: CountryGetApiCalendar;
  };

  export class GetApiCalendarError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiCalendarError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetApiCalendarEarningsRequest = {
    /**
     * First market day, inclusive, `YYYY-MM-DD`. Default: today in New York. Days more than 7 days
     * before today hold no rows.
     */
    fromDate?: string;
    /** Last market day, exclusive. Default `from_date` + 7 days; span capped at 45 days. */
    toDate?: string;
    /**
     * Only these companies, comma-separated, up to 50. Another share class of a company matches and
     * answers under the symbol you asked for.
     */
    ticker?: string;
    /** Only this sector, case-insensitive, as `/api/symbols/` spells it. */
    sector?: string;
    /** `full` adds `previous_read` and `report_read` to each row. */
    detail?: DetailGetApiCalendarEarnings;
  };

  export class GetApiCalendarEarningsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiCalendarEarningsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
