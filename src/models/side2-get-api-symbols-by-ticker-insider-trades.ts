import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters the paginated `events` list only; the first page's aggregates always cover both sides.
 */
export const Side2GetApiSymbolsByTickerInsiderTrades = {
  Buy: "buy",
  Sell: "sell",
  All: "all",
} as const;
export type Side2GetApiSymbolsByTickerInsiderTrades =
  | (typeof Side2GetApiSymbolsByTickerInsiderTrades)[keyof typeof Side2GetApiSymbolsByTickerInsiderTrades]
  | (string & {});

export const side2GetApiSymbolsByTickerInsiderTradesSchema: EnumSchema<Side2GetApiSymbolsByTickerInsiderTrades> =
  s.enumOf<Side2GetApiSymbolsByTickerInsiderTrades>(Side2GetApiSymbolsByTickerInsiderTrades);
