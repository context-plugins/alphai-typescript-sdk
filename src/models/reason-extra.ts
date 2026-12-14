import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReasonExtra = {
  SearchUnavailable: "search_unavailable",
} as const;
export type ReasonExtra = (typeof ReasonExtra)[keyof typeof ReasonExtra] | (string & {});

export const reasonExtraSchema: EnumSchema<ReasonExtra> = s.enumOf<ReasonExtra>(ReasonExtra);
