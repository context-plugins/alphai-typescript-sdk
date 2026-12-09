import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BodyOauthRevokeOauthRevokePost = {
  token: string;
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bodyOauthRevokeOauthRevokePostSchema: Schema<BodyOauthRevokeOauthRevokePost> =
  s.object<BodyOauthRevokeOauthRevokePost>(
    {
      token: s.string(),
      clientId: s.optional(s.string()),
      _keysMap: {
        clientId: "client_id",
      },
    },
    { additionalProperties: s.json() },
  );
