import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Response format. `json` (default) is the page described below. `csv` streams the same feed as a
 * file: one row per insider event, the same filters (`symbol`, `min_relevance`, `is_10b5_1`,
 * `from_date`/`to_date`, `sort`, `cursor`), walked page by page on the server up to your plan's
 * **row cap** — Free 500, Basic 2 000, Pro 10 000 rows per file — inside your plan's archive
 * horizon (30 / 90 / 180 days). `page_size` has no effect on CSV. One request counts once against
 * your rate limit, whatever the file's length.
 *
 * Where a JSON page past the horizon returns 403, the file stops at the horizon and the response
 * headers say so (`X-Alphai-Truncated: archive_horizon`). Validation errors (a bad cursor, an
 * inverted window, a window with `sort=ingested`) are the same 400 JSON bodies as for
 * `format=json`, sent before any row.
 *
 * Concurrent feed changes or a connection error can interrupt the stream after headers are sent.
 * Accept a file only after the stream completes and the number of parsed CSV data rows matches
 * `X-Alphai-Rows`. Otherwise discard the partial file and retry the original request; do not
 * advance to `X-Alphai-Next-Cursor`.
 *
 * Response: `Content-Type: text/csv; charset=utf-8`, `Content-Disposition: attachment;
 * filename="alphai-insider-<date>.csv"`, `Cache-Control: private, no-store`, plus the `X-Alphai-*`
 * headers listed under the 200 response: `X-Alphai-Rows` (data rows in the file),
 * `X-Alphai-Row-Cap` (your plan's cap), `X-Alphai-Truncated` (`row_cap` — more rows exist, continue
 * with the cursor; `archive_horizon` — the walk reached your plan's archive depth; `false` — the
 * file holds everything the filters select) and `X-Alphai-Next-Cursor` (present when there is more:
 * the same token a JSON page would have returned at that position, so you can continue in either
 * format).
 *
 * Columns, in order: `uid`, `time_published`, `tickers` (`|`-joined), `title`, `url`, `category`,
 * `relevance_score`, `side`, `transaction_code`, `shares`, `avg_price_usd`, `total_value_usd`,
 * `is_10b5_1`, `insider_name`, `insider_title`, `is_officer`, `is_director`,
 * `is_ten_percent_owner`, `transaction_date`, `filed_at`, `late_filing`, `summary` — the JSON
 * item's fields and its `insider` block flattened (event columns are empty for a row without a
 * block). RFC 4180 quoting, LF line endings, UTF-8, timestamps in ISO 8601 UTC (`Z`), booleans
 * `true`/`false`, an empty cell for null, never the article body. A free-text cell that begins with
 * `=`, `+`, `-`, `@` or a tab is prefixed with an apostrophe so it cannot run as a formula when the
 * file is opened in a spreadsheet.
 *
 * Select the format with this parameter only: an `Accept: text/csv` header on its own still returns
 * JSON, and a client that sends `Accept: application/json` together with `format=csv` gets 406.
 * With `sort=ingested` and no cursor the file holds the newest rows (up to the cap) in ingest order
 * and the cursor parks at the head, like the JSON prime page; with a cursor it holds everything
 * since that position, with rows older than your archive horizon skipped and reported as
 * `archive_horizon`.
 */
export const FormatGetApiNewsInsider = {
  Json: "json",
  Csv: "csv",
} as const;
export type FormatGetApiNewsInsider =
  | (typeof FormatGetApiNewsInsider)[keyof typeof FormatGetApiNewsInsider]
  | (string & {});

export const formatGetApiNewsInsiderSchema: EnumSchema<FormatGetApiNewsInsider> =
  s.enumOf<FormatGetApiNewsInsider>(FormatGetApiNewsInsider);
