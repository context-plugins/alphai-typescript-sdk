import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** asc or desc (default). Missing metrics always remain last. */
export const OrderGetRadarSnapshot = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type OrderGetRadarSnapshot =
  | (typeof OrderGetRadarSnapshot)[keyof typeof OrderGetRadarSnapshot]
  | (string & {});

export const orderGetRadarSnapshotSchema: EnumSchema<OrderGetRadarSnapshot> =
  s.enumOf<OrderGetRadarSnapshot>(OrderGetRadarSnapshot);
