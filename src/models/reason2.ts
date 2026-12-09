import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Reason2 = {
  NonSecSymbol: "non_sec_symbol",
  UnknownSymbol: "unknown_symbol",
  MissingCik: "missing_cik",
  IssuerChanged: "issuer_changed",
} as const;
export type Reason2 = (typeof Reason2)[keyof typeof Reason2] | (string & {});

export const reason2Schema: EnumSchema<Reason2> = s.enumOf<Reason2>(Reason2);
