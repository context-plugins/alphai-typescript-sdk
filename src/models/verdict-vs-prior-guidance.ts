import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const VerdictVsPriorGuidance = {
  Above: "above",
  InLine: "in line",
  Below: "below",
  Na: "n/a",
} as const;
export type VerdictVsPriorGuidance =
  | (typeof VerdictVsPriorGuidance)[keyof typeof VerdictVsPriorGuidance]
  | (string & {});

export const verdictVsPriorGuidanceSchema: EnumSchema<VerdictVsPriorGuidance> =
  s.enumOf<VerdictVsPriorGuidance>(VerdictVsPriorGuidance);
