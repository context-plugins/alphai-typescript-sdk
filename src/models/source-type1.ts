import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `sec_form8k` for a US filer's item 2.02, `sec_form6k` for a foreign private issuer's earnings
 * release.
 */
export const SourceType1 = {
  SecForm8K: "sec_form8k",
  SecForm6K: "sec_form6k",
} as const;
export type SourceType1 = (typeof SourceType1)[keyof typeof SourceType1] | (string & {});

export const sourceType1Schema: EnumSchema<SourceType1> = s.enumOf<SourceType1>(SourceType1);
