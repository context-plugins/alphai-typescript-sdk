import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BodyOauthTokenOauthTokenPost = {
  grantType?: string;
  code?: string;
  codeVerifier?: string;
  redirectUri?: string;
  refreshToken?: string;
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bodyOauthTokenOauthTokenPostSchema: Schema<BodyOauthTokenOauthTokenPost> =
  s.object<BodyOauthTokenOauthTokenPost>(
    {
      grantType: s.optional(s.string()),
      code: s.optional(s.string()),
      codeVerifier: s.optional(s.string()),
      redirectUri: s.optional(s.string()),
      refreshToken: s.optional(s.string()),
      clientId: s.optional(s.string()),
      _keysMap: {
        grantType: "grant_type",
        codeVerifier: "code_verifier",
        redirectUri: "redirect_uri",
        refreshToken: "refresh_token",
        clientId: "client_id",
      },
    },
    { additionalProperties: s.json() },
  );
