import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Narrow by importance tier. */
export const ImportanceGetApiCalendar = {
  High: "high",
  Medium: "medium",
  Low: "low",
} as const;
export type ImportanceGetApiCalendar =
  | (typeof ImportanceGetApiCalendar)[keyof typeof ImportanceGetApiCalendar]
  | (string & {});

export const importanceGetApiCalendarSchema: EnumSchema<ImportanceGetApiCalendar> =
  s.enumOf<ImportanceGetApiCalendar>(ImportanceGetApiCalendar);
