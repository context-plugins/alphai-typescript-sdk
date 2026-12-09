import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Revenue guidance the company gave in that report, as printed. Not an analyst estimate. */
export type Guidance = {
  period?: string | null;
  revenue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guidanceSchema: Schema<Guidance> = s.object<Guidance>(
  {
    period: s.optionalNullable(s.string()),
    revenue: s.string(),
  },
  { additionalProperties: s.json() },
);
