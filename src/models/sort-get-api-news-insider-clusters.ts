import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortGetApiNewsInsiderClusters = {
  Recent: "recent",
  Buyers: "buyers",
  Value: "value",
} as const;
export type SortGetApiNewsInsiderClusters =
  | (typeof SortGetApiNewsInsiderClusters)[keyof typeof SortGetApiNewsInsiderClusters]
  | (string & {});

export const sortGetApiNewsInsiderClustersSchema: EnumSchema<SortGetApiNewsInsiderClusters> =
  s.enumOf<SortGetApiNewsInsiderClusters>(SortGetApiNewsInsiderClusters);
