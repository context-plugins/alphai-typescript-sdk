import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `published` (default) is the reverse-chronological feed. `ingested` is delta-polling mode, with
 * the same contract as on `/api/news/`. Cursors are mode-specific: a cursor is only valid with the
 * sort mode that issued it (a mismatch returns 400).
 */
export const Sort1GetApiNewsMacro = {
  Published: "published",
  Ingested: "ingested",
} as const;
export type Sort1GetApiNewsMacro =
  | (typeof Sort1GetApiNewsMacro)[keyof typeof Sort1GetApiNewsMacro]
  | (string & {});

export const sort1GetApiNewsMacroSchema: EnumSchema<Sort1GetApiNewsMacro> =
  s.enumOf<Sort1GetApiNewsMacro>(Sort1GetApiNewsMacro);
