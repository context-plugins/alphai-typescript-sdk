import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verdictVsPriorGuidanceSchema, type VerdictVsPriorGuidance } from "./verdict-vs-prior-guidance.js";

export type VsPriorGuidance = {
  metric?: string;
  priorGuidance?: string;
  actual?: string;
  verdict?: VerdictVsPriorGuidance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vsPriorGuidanceSchema: Schema<VsPriorGuidance> = s.object<VsPriorGuidance>(
  {
    metric: s.optional(s.string()),
    priorGuidance: s.optional(s.string()),
    actual: s.optional(s.string()),
    verdict: s.optional(s.lazy(() => verdictVsPriorGuidanceSchema)),
    _keysMap: {
      priorGuidance: "prior_guidance",
    },
  },
  { additionalProperties: s.json() },
);
