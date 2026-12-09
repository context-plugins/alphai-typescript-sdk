import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `story` collapses coverage of one event to its best-ranked article, with `story_id`,
 * `sources_count` and `sources` on each item.
 */
export const CollapseGetApiNewsSearch = {
  Story: "story",
} as const;
export type CollapseGetApiNewsSearch =
  | (typeof CollapseGetApiNewsSearch)[keyof typeof CollapseGetApiNewsSearch]
  | (string & {});

export const collapseGetApiNewsSearchSchema: EnumSchema<CollapseGetApiNewsSearch> =
  s.enumOf<CollapseGetApiNewsSearch>(CollapseGetApiNewsSearch);
