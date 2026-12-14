import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReasonRadarTickerContext = {
  NonSecSymbol: "non_sec_symbol",
  UnknownSymbol: "unknown_symbol",
  MissingCik: "missing_cik",
  IssuerChanged: "issuer_changed",
} as const;
export type ReasonRadarTickerContext =
  | (typeof ReasonRadarTickerContext)[keyof typeof ReasonRadarTickerContext]
  | (string & {});

export const reasonRadarTickerContextSchema: EnumSchema<ReasonRadarTickerContext> =
  s.enumOf<ReasonRadarTickerContext>(ReasonRadarTickerContext);
