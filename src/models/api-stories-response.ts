import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { status3Schema, type Status3 } from "./status3.js";

export type ApiStoriesResponse = {
  status: Status3;
  story?: unknown;
  /** The surviving story's id, when `status` is `merged`. */
  redirectTo?: string | null;
  article?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiStoriesResponseSchema: Schema<ApiStoriesResponse> = s.object<ApiStoriesResponse>(
  {
    status: status3Schema,
    story: s.optional(s.unknown()),
    redirectTo: s.optionalNullable(s.string()),
    article: s.optional(s.unknown()),
    _keysMap: {
      redirectTo: "redirect_to",
    },
  },
  { additionalProperties: s.json() },
);
