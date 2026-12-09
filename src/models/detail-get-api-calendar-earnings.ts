import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `full` adds `previous_read` and `report_read` to each row. */
export const DetailGetApiCalendarEarnings = {
  Compact: "compact",
  Full: "full",
} as const;
export type DetailGetApiCalendarEarnings =
  | (typeof DetailGetApiCalendarEarnings)[keyof typeof DetailGetApiCalendarEarnings]
  | (string & {});

export const detailGetApiCalendarEarningsSchema: EnumSchema<DetailGetApiCalendarEarnings> =
  s.enumOf<DetailGetApiCalendarEarnings>(DetailGetApiCalendarEarnings);
