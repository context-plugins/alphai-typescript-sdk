import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Window ending at as_of, not at wall-clock now. */
export const WindowGetRadarSnapshot = {
  _4H: "4h",
  _24H: "24h",
} as const;
export type WindowGetRadarSnapshot =
  | (typeof WindowGetRadarSnapshot)[keyof typeof WindowGetRadarSnapshot]
  | (string & {});

export const windowGetRadarSnapshotSchema: EnumSchema<WindowGetRadarSnapshot> =
  s.enumOf<WindowGetRadarSnapshot>(WindowGetRadarSnapshot);
