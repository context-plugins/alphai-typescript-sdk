import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  earningsCalendarItemInternalSchema,
  earningsCalendarItemSchema,
  type EarningsCalendarItem,
} from "./earnings-calendar-item.js";

export type EarningsCalendar = {
  /** First market day of the window. */
  fromDate: string;
  /** Last market day of the window, exclusive. */
  toDate: string;
  items: EarningsCalendarItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const earningsCalendarProperties: s.Shape<EarningsCalendar> = {
  fromDate: s.dateOnly(),
  toDate: s.dateOnly(),
  items: s.array(s.lazy(() => earningsCalendarItemInternalSchema)),
  _keysMap: {
    fromDate: "from_date",
    toDate: "to_date",
  },
};

export const earningsCalendarInternalSchema: Schema<EarningsCalendar> = s.object<EarningsCalendar>(
  earningsCalendarProperties,
  { additionalProperties: s.json() },
);

export const earningsCalendarSchema: Schema<EarningsCalendar> = s.lazySchema(() =>
  s.object<EarningsCalendar>(
    {
      ...earningsCalendarProperties,
      items: s.array(s.lazy(() => earningsCalendarItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
