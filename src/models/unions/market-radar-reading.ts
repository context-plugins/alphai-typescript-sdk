import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type MarketRadarReading = string;

export const marketRadarReadingSchema: Schema<MarketRadarReading> = s.of<MarketRadarReading>(
  s.union([s.string()]),
);
