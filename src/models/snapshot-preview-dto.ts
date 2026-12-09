import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventContextSnapshotPreviewDtoSchema,
  type EventContextSnapshotPreviewDto,
} from "./event-context-snapshot-preview-dto.js";
import { radarCalculationParamsSchema, type RadarCalculationParams } from "./radar-calculation-params.js";
import { radarReadingSchema, type RadarReading } from "./radar-reading.js";
import { radarSignalAccessSchema, type RadarSignalAccess } from "./radar-signal-access.js";
import { radarSnapshotFreshnessSchema, type RadarSnapshotFreshness } from "./radar-snapshot-freshness.js";
import { radarSnapshotSummarySchema, type RadarSnapshotSummary } from "./radar-snapshot-summary.js";
import { radarWatchlistCoverageSchema, type RadarWatchlistCoverage } from "./radar-watchlist-coverage.js";
import { windowSchema, type Window } from "./window.js";

export type SnapshotPreviewDto = {
  snapshotId: string;
  methodologyVersion: string;
  /** @default true */
  researchOnly?: boolean;
  /** @default false */
  pointInTime?: boolean;
  asOf: Date;
  previewReferenceAt: Date;
  freshness: RadarSnapshotFreshness;
  access: RadarSignalAccess;
  window: Window;
  parameters: RadarCalculationParams;
  limitations: string[];
  inputHashes: Record<string, string>;
  universe: number;
  summary: RadarSnapshotSummary;
  watchlistCoverage: RadarWatchlistCoverage;
  total: number;
  offset: number;
  nextOffset: number;
  nextCursor: string;
  previousCursor: string;
  results: RadarReading[];
  eventContext?: EventContextSnapshotPreviewDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotPreviewDtoSchema: Schema<SnapshotPreviewDto> = s.object<SnapshotPreviewDto>(
  {
    snapshotId: s.string(),
    methodologyVersion: s.string(),
    researchOnly: s.defaulted(s.boolean(), true),
    pointInTime: s.defaulted(s.boolean(), false),
    asOf: s.dateTime(),
    previewReferenceAt: s.dateTime(),
    freshness: radarSnapshotFreshnessSchema,
    access: radarSignalAccessSchema,
    window: windowSchema,
    parameters: radarCalculationParamsSchema,
    limitations: s.array(s.string()),
    inputHashes: s.record(s.string(), s.string()),
    universe: s.int(),
    summary: radarSnapshotSummarySchema,
    watchlistCoverage: radarWatchlistCoverageSchema,
    total: s.int(),
    offset: s.int(),
    nextOffset: s.int(),
    nextCursor: s.string(),
    previousCursor: s.string(),
    results: s.array(s.lazy(() => radarReadingSchema)),
    eventContext: s.optional(s.lazy(() => eventContextSnapshotPreviewDtoSchema)),
    _keysMap: {
      snapshotId: "snapshot_id",
      methodologyVersion: "methodology_version",
      researchOnly: "research_only",
      pointInTime: "point_in_time",
      asOf: "as_of",
      previewReferenceAt: "preview_reference_at",
      inputHashes: "input_hashes",
      watchlistCoverage: "watchlist_coverage",
      nextOffset: "next_offset",
      nextCursor: "next_cursor",
      previousCursor: "previous_cursor",
      eventContext: "event_context",
    },
  },
  { additionalProperties: s.json() },
);
