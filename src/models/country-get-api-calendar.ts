import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** v1 covers US releases only. */
export const CountryGetApiCalendar = {
  Us: "US",
} as const;
export type CountryGetApiCalendar =
  | (typeof CountryGetApiCalendar)[keyof typeof CountryGetApiCalendar]
  | (string & {});

export const countryGetApiCalendarSchema: EnumSchema<CountryGetApiCalendar> =
  s.enumOf<CountryGetApiCalendar>(CountryGetApiCalendar);
