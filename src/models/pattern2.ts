import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Pattern2 = {
  OpenMarket: "open_market",
} as const;
export type Pattern2 = (typeof Pattern2)[keyof typeof Pattern2] | (string & {});

export const pattern2Schema: EnumSchema<Pattern2> = s.enumOf<Pattern2>(Pattern2);
