import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

export type ClusterBuyer = {
  name: string;
  title: string;
  isOfficer: boolean;
  isDirector: boolean;
  isTenPercentOwner: boolean;
  role: Role;
  reason: unknown;
  duplicateOf: string | null;
  fills: number;
  /** Sum of this buyer's priced fills (decimal string). */
  usd: string | null;
  firstDate: string;
  lastDate: string;
  /**
   * The `uid`s of the insider news rows fronting this buyer's filings — fetch `/api/news/{uid}/`
   * for the event.
   */
  newsUids: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterBuyerSchema: Schema<ClusterBuyer> = s.object<ClusterBuyer>(
  {
    name: s.string(),
    title: s.string(),
    isOfficer: s.boolean(),
    isDirector: s.boolean(),
    isTenPercentOwner: s.boolean(),
    role: roleSchema,
    reason: s.unknown(),
    duplicateOf: s.nullable(s.string()),
    fills: s.int(),
    usd: s.nullable(s.string()),
    firstDate: s.dateOnly(),
    lastDate: s.dateOnly(),
    newsUids: s.array(s.string()),
    _keysMap: {
      isOfficer: "is_officer",
      isDirector: "is_director",
      isTenPercentOwner: "is_ten_percent_owner",
      duplicateOf: "duplicate_of",
      firstDate: "first_date",
      lastDate: "last_date",
      newsUids: "news_uids",
    },
  },
  { additionalProperties: s.json() },
);
