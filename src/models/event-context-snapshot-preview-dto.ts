import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityScopeSchema, type IdentityScope } from "./identity-scope.js";
import { maxAgeSecondsSchema, type MaxAgeSeconds } from "./max-age-seconds.js";
import { reason11Schema, type Reason11 } from "./reason11.js";
import { status2Schema, type Status2 } from "./status2.js";

export type EventContextSnapshotPreviewDto = {
  status?: Status2;
  reason?: Reason11;
  asOf?: Date;
  generatedAt?: Date;
  ageSeconds?: number;
  maxAgeSeconds?: MaxAgeSeconds;
  filingsLookbackDays?: number;
  clusterLookbackDays?: number;
  identityScope?: IdentityScope;
  /** @default false */
  pointInTime?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventContextSnapshotPreviewDtoSchema: Schema<EventContextSnapshotPreviewDto> =
  s.object<EventContextSnapshotPreviewDto>(
    {
      status: s.optional(s.lazy(() => status2Schema)),
      reason: s.optional(s.lazy(() => reason11Schema)),
      asOf: s.optional(s.dateTime()),
      generatedAt: s.optional(s.dateTime()),
      ageSeconds: s.optional(s.int()),
      maxAgeSeconds: s.optional(s.lazy(() => maxAgeSecondsSchema)),
      filingsLookbackDays: s.optional(s.int()),
      clusterLookbackDays: s.optional(s.int()),
      identityScope: s.optional(s.lazy(() => identityScopeSchema)),
      pointInTime: s.defaulted(s.boolean(), false),
      _keysMap: {
        asOf: "as_of",
        generatedAt: "generated_at",
        ageSeconds: "age_seconds",
        maxAgeSeconds: "max_age_seconds",
        filingsLookbackDays: "filings_lookback_days",
        clusterLookbackDays: "cluster_lookback_days",
        identityScope: "identity_scope",
        pointInTime: "point_in_time",
      },
    },
    { additionalProperties: s.json() },
  );
