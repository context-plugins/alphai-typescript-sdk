import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { radarClusterContextSchema, type RadarClusterContext } from "./radar-cluster-context.js";
import { radarFilingContextSchema, type RadarFilingContext } from "./radar-filing-context.js";
import {
  statusRadarTickerContextSchema,
  type StatusRadarTickerContext,
} from "./status-radar-ticker-context.js";
import { cikSchema, type Cik } from "./unions/cik.js";
import { clusterBuysCountSchema, type ClusterBuysCount } from "./unions/cluster-buys-count.js";
import { filingsCountSchema, type FilingsCount } from "./unions/filings-count.js";
import {
  reasonRadarTickerContextAnyOfSchema,
  type ReasonRadarTickerContextAnyOf,
} from "./unions/reason-radar-ticker-context-any-of.js";

export type RadarTickerContext = {
  ticker: string;
  cik: Cik;
  status: StatusRadarTickerContext;
  reason?: ReasonRadarTickerContextAnyOf;
  filingsCount?: FilingsCount;
  filings?: RadarFilingContext[];
  clusterBuysCount?: ClusterBuysCount;
  clusterBuys?: RadarClusterContext[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const radarTickerContextSchema: Schema<RadarTickerContext> = s.object<RadarTickerContext>(
  {
    ticker: s.string(),
    cik: cikSchema,
    status: statusRadarTickerContextSchema,
    reason: s.optional(s.lazy(() => reasonRadarTickerContextAnyOfSchema)),
    filingsCount: s.optional(s.lazy(() => filingsCountSchema)),
    filings: s.optional(s.array(s.lazy(() => radarFilingContextSchema))),
    clusterBuysCount: s.optional(s.lazy(() => clusterBuysCountSchema)),
    clusterBuys: s.optional(s.array(s.lazy(() => radarClusterContextSchema))),
    _keysMap: {
      filingsCount: "filings_count",
      clusterBuysCount: "cluster_buys_count",
      clusterBuys: "cluster_buys",
    },
  },
  { additionalProperties: s.json() },
);
