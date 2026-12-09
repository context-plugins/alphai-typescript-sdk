import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { radarClusterContextSchema, type RadarClusterContext } from "./radar-cluster-context.js";
import { radarFilingContextSchema, type RadarFilingContext } from "./radar-filing-context.js";
import { reason2Schema, type Reason2 } from "./reason2.js";
import { status11Schema, type Status11 } from "./status11.js";

export type EventContext = {
  ticker?: string;
  cik?: number;
  status?: Status11;
  reason?: Reason2;
  filingsCount?: number;
  filings?: RadarFilingContext[];
  clusterBuysCount?: number;
  clusterBuys?: RadarClusterContext[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventContextSchema: Schema<EventContext> = s.object<EventContext>(
  {
    ticker: s.optional(s.string()),
    cik: s.optional(s.int()),
    status: s.optional(s.lazy(() => status11Schema)),
    reason: s.optional(s.lazy(() => reason2Schema)),
    filingsCount: s.optional(s.int()),
    filings: s.optional(s.array(s.lazy(() => radarFilingContextSchema))),
    clusterBuysCount: s.optional(s.int()),
    clusterBuys: s.optional(s.array(s.lazy(() => radarClusterContextSchema))),
    _keysMap: {
      filingsCount: "filings_count",
      clusterBuysCount: "cluster_buys_count",
      clusterBuys: "cluster_buys",
    },
  },
  { additionalProperties: s.json() },
);
