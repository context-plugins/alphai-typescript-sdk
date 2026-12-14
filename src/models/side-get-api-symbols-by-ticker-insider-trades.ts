import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SideGetApiSymbolsByTickerInsiderTrades = {
  Buy: "buy",
  Sell: "sell",
  All: "all",
} as const;
export type SideGetApiSymbolsByTickerInsiderTrades =
  | (typeof SideGetApiSymbolsByTickerInsiderTrades)[keyof typeof SideGetApiSymbolsByTickerInsiderTrades]
  | (string & {});

export const sideGetApiSymbolsByTickerInsiderTradesSchema: EnumSchema<SideGetApiSymbolsByTickerInsiderTrades> =
  s.enumOf<SideGetApiSymbolsByTickerInsiderTrades>(SideGetApiSymbolsByTickerInsiderTrades);
