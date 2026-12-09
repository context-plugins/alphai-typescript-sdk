import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Direct or indirect holding pool. */
export const OwnershipForm1 = {
  D: "D",
  I: "I",
} as const;
export type OwnershipForm1 = (typeof OwnershipForm1)[keyof typeof OwnershipForm1] | (string & {});

export const ownershipForm1Schema: EnumSchema<OwnershipForm1> = s.enumOf<OwnershipForm1>(OwnershipForm1);
