import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mode1Schema, type Mode1 } from "./mode1.js";

export type RadarSnapshotFreshness = {
  mode?: Mode1;
  effectiveDelaySeconds: number;
  generatedAt?: Date;
  sourceWatermark?: Date;
  sourceCheckedAt?: Date;
  unavailableReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const radarSnapshotFreshnessSchema: Schema<RadarSnapshotFreshness> = s.object<RadarSnapshotFreshness>(
  {
    mode: s.optional(s.lazy(() => mode1Schema)),
    effectiveDelaySeconds: s.int(),
    generatedAt: s.optional(s.dateTime()),
    sourceWatermark: s.optional(s.dateTime()),
    sourceCheckedAt: s.optional(s.dateTime()),
    unavailableReason: s.optional(s.string()),
    _keysMap: {
      effectiveDelaySeconds: "effective_delay_seconds",
      generatedAt: "generated_at",
      sourceWatermark: "source_watermark",
      sourceCheckedAt: "source_checked_at",
      unavailableReason: "unavailable_reason",
    },
  },
  { additionalProperties: s.json() },
);
