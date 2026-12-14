import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonExtraSchema, type ReasonExtra } from "./reason-extra.js";

export type Extra = {
  reason?: ReasonExtra;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extraSchema: Schema<Extra> = s.object<Extra>(
  {
    reason: s.optional(s.lazy(() => reasonExtraSchema)),
  },
  { additionalProperties: s.json() },
);
