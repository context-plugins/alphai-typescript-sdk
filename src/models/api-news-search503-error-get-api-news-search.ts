import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { extraSchema, type Extra } from "./extra.js";

export type ApiNewsSearch503ErrorGetApiNewsSearch = {
  message?: string;
  extra?: Extra;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiNewsSearch503ErrorGetApiNewsSearchSchema: Schema<ApiNewsSearch503ErrorGetApiNewsSearch> =
  s.object<ApiNewsSearch503ErrorGetApiNewsSearch>(
    {
      message: s.optional(s.string()),
      extra: s.optional(s.lazy(() => extraSchema)),
    },
    { additionalProperties: s.json() },
  );
