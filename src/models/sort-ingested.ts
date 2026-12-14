import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortIngested = {
  Published: "published",
  Ingested: "ingested",
} as const;
export type SortIngested = (typeof SortIngested)[keyof typeof SortIngested] | (string & {});

export const sortIngestedSchema: EnumSchema<SortIngested> = s.enumOf<SortIngested>(SortIngested);
