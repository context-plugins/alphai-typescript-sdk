import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `format=csv` only. Why the file ended: `row_cap` (more rows exist; continue with
 * `X-Alphai-Next-Cursor`), `archive_horizon` (the walk reached your plan's archive depth), or
 * `false` (the file holds everything the filters select).
 */
export const XAlphaiTruncatedGetApiNewsInsider = {
  RowCap: "row_cap",
  ArchiveHorizon: "archive_horizon",
  False: "false",
} as const;
export type XAlphaiTruncatedGetApiNewsInsider =
  | (typeof XAlphaiTruncatedGetApiNewsInsider)[keyof typeof XAlphaiTruncatedGetApiNewsInsider]
  | (string & {});

export const xAlphaiTruncatedGetApiNewsInsiderSchema: EnumSchema<XAlphaiTruncatedGetApiNewsInsider> =
  s.enumOf<XAlphaiTruncatedGetApiNewsInsider>(XAlphaiTruncatedGetApiNewsInsider);
