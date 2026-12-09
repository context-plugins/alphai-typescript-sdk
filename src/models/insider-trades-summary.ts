import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allTimeInternalSchema, allTimeSchema, type AllTime } from "./all-time.js";
import { insiderTradesTopInsiderSchema, type InsiderTradesTopInsider } from "./insider-trades-top-insider.js";
import { last12MInternalSchema, last12MSchema, type Last12M } from "./last12-m.js";
import { last3MInternalSchema, last3MSchema, type Last3M } from "./last3-m.js";

export type InsiderTradesSummary = {
  last3M: Last3M;
  last12M: Last12M;
  allTime: AllTime;
  /** Most active reporters of the last 12 months, at most five. */
  topInsiders: InsiderTradesTopInsider[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const insiderTradesSummaryProperties: s.Shape<InsiderTradesSummary> = {
  last3M: last3MInternalSchema,
  last12M: last12MInternalSchema,
  allTime: allTimeInternalSchema,
  topInsiders: s.array(s.lazy(() => insiderTradesTopInsiderSchema)),
  _keysMap: {
    last3M: "last_3m",
    last12M: "last_12m",
    allTime: "all_time",
    topInsiders: "top_insiders",
  },
};

export const insiderTradesSummaryInternalSchema: Schema<InsiderTradesSummary> =
  s.object<InsiderTradesSummary>(insiderTradesSummaryProperties, { additionalProperties: s.json() });

export const insiderTradesSummarySchema: Schema<InsiderTradesSummary> = s.lazySchema(() =>
  s.object<InsiderTradesSummary>(
    {
      ...insiderTradesSummaryProperties,
      last3M: last3MSchema,
      last12M: last12MSchema,
      allTime: allTimeSchema,
    },
    { additionalProperties: s.json() },
  ),
);
