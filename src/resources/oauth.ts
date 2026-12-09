import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { contentTypeSchema, type ContentType } from "../models/content-type.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import type { Servers } from "../servers.js";

export class OAuth {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * internal_list_user_grants_oauth_internal_users__user_id__grants_get
   *
   * @returns Successful Response
   *
   * @throws {@link OAuth.InternalListUserGrantsOauthInternalUsersUserIdGrantsGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  internalListUserGrantsOauthInternalUsersUserIdGrantsGet(
    request: OAuth.InternalListUserGrantsOauthInternalUsersUserIdGrantsGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, OAuth.InternalListUserGrantsOauthInternalUsersUserIdGrantsGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/oauth/internal/users/{user_id}/grants"),
        auth: noneAuth,
        pathParams: [{ name: "user_id", value: request.userId, schema: s.int() }],
        query: [],
        headers: [
          { name: "X-Internal-Ts", value: request.xInternalTs, schema: s.optional(s.string()) },
          { name: "X-Internal-Sig", value: request.xInternalSig, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: OAuth.InternalListUserGrantsOauthInternalUsersUserIdGrantsGetError,
      },
      options,
    );
  }

  /**
   * internal_revoke_user_grant_oauth_internal_users__user_id__grants__client_id__delete
   *
   * @returns Successful Response
   *
   * @throws {@link OAuth.InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  internalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDelete(
    request: OAuth.InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, OAuth.InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/oauth/internal/users/{user_id}/grants/{client_id}"),
        auth: noneAuth,
        pathParams: [
          { name: "user_id", value: request.userId, schema: s.int() },
          { name: "client_id", value: request.clientId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Internal-Ts", value: request.xInternalTs, schema: s.optional(s.string()) },
          { name: "X-Internal-Sig", value: request.xInternalSig, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: OAuth.InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteError,
      },
      options,
    );
  }

  /**
   * oauth_authorize_consent_oauth_authorize_consent_post
   *
   * @returns Successful Response
   *
   * @throws {@link OAuth.OauthAuthorizeConsentOauthAuthorizeConsentPostError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  oauthAuthorizeConsentOauthAuthorizeConsentPost(
    request: OAuth.OauthAuthorizeConsentOauthAuthorizeConsentPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, OAuth.OauthAuthorizeConsentOauthAuthorizeConsentPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/oauth/authorize/consent"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "Content-Type", value: request.contentType, schema: contentTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "intent", value: request.intent, schema: s.string() },
            { name: "csrf", value: request.csrf, schema: s.string() },
            { name: "decision", value: request.decision, schema: s.string() },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: OAuth.OauthAuthorizeConsentOauthAuthorizeConsentPostError,
      },
      options,
    );
  }

  /**
   * oauth_authorize_oauth_authorize_get
   *
   * @returns Successful Response
   *
   * @throws {@link OAuth.OauthAuthorizeOauthAuthorizeGetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  oauthAuthorizeOauthAuthorizeGet(
    request: OAuth.OauthAuthorizeOauthAuthorizeGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, OAuth.OauthAuthorizeOauthAuthorizeGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/oauth/authorize"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "response_type", value: request.responseType, schema: s.string() },
          { name: "client_id", value: request.clientId, schema: s.string() },
          { name: "redirect_uri", value: request.redirectUri, schema: s.string() },
          { name: "code_challenge", value: request.codeChallenge, schema: s.string() },
          { name: "code_challenge_method", value: request.codeChallengeMethod, schema: s.string() },
          { name: "scope", value: request.scope, schema: s.defaulted(s.string(), "tools.read") },
          { name: "state", value: request.state, schema: s.optional(s.string()) },
          { name: "handoff", value: request.handoff, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: OAuth.OauthAuthorizeOauthAuthorizeGetError,
      },
      options,
    );
  }

  /**
   * oauth_introspect_oauth_introspect_post
   *
   * @remarks
   * RFC 7662 introspection — INTERNAL ONLY.
   *
   * Per RFC 7662 §2.1 this endpoint must authenticate the caller. We require an HMAC over
   * ``f'{ts}:{token}'`` using ``MCP_BACKEND_SHARED_SECRET`` in headers ``X-Internal-Sig`` +
   * ``X-Internal-Ts``. Public OAuth clients are expected to use the JWT directly (audience/issuer
   * validation gives them everything they need); this endpoint exists for the backend's own use.
   *
   * @returns Successful Response
   *
   * @throws {@link OAuth.OauthIntrospectOauthIntrospectPostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  oauthIntrospectOauthIntrospectPost(
    request: OAuth.OauthIntrospectOauthIntrospectPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, OAuth.OauthIntrospectOauthIntrospectPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/oauth/introspect"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "Content-Type", value: request.contentType, schema: contentTypeSchema },
          { name: "X-Internal-Ts", value: request.xInternalTs, schema: s.optional(s.string()) },
          { name: "X-Internal-Sig", value: request.xInternalSig, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "token", value: request.token, schema: s.string() }],
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: OAuth.OauthIntrospectOauthIntrospectPostError,
      },
      options,
    );
  }

  /**
   * oauth_register_oauth_register_post
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  oauthRegisterOauthRegisterPost(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/oauth/register"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * oauth_revoke_oauth_revoke_post
   *
   * @returns Successful Response
   *
   * @throws {@link OAuth.OauthRevokeOauthRevokePostError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  oauthRevokeOauthRevokePost(
    request: OAuth.OauthRevokeOauthRevokePostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, OAuth.OauthRevokeOauthRevokePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/oauth/revoke"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "Content-Type", value: request.contentType, schema: contentTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "token", value: request.token, schema: s.string() },
            { name: "client_id", value: request.clientId, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: OAuth.OauthRevokeOauthRevokePostError,
      },
      options,
    );
  }

  /**
   * oauth_token_oauth_token_post
   *
   * @returns Successful Response
   *
   * @throws {@link OAuth.OauthTokenOauthTokenPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlphaaiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  oauthTokenOauthTokenPost(
    request: OAuth.OauthTokenOauthTokenPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, OAuth.OauthTokenOauthTokenPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/oauth/token"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "Content-Type", value: request.contentType, schema: contentTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "grant_type", value: request.grantType, schema: s.optional(s.string()) },
            { name: "code", value: request.code, schema: s.optional(s.string()) },
            { name: "code_verifier", value: request.codeVerifier, schema: s.optional(s.string()) },
            { name: "redirect_uri", value: request.redirectUri, schema: s.optional(s.string()) },
            { name: "refresh_token", value: request.refreshToken, schema: s.optional(s.string()) },
            { name: "client_id", value: request.clientId, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: OAuth.OauthTokenOauthTokenPostError,
      },
      options,
    );
  }
}

export namespace OAuth {
  export type InternalListUserGrantsOauthInternalUsersUserIdGrantsGetRequest = {
    userId: number;
    xInternalTs?: string;
    xInternalSig?: string;
  };

  export class InternalListUserGrantsOauthInternalUsersUserIdGrantsGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<InternalListUserGrantsOauthInternalUsersUserIdGrantsGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteRequest = {
    userId: number;
    clientId: string;
    xInternalTs?: string;
    xInternalSig?: string;
  };

  export class InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type OauthAuthorizeConsentOauthAuthorizeConsentPostRequest = {
    contentType: ContentType;
    intent: string;
    csrf: string;
    decision: string;
  };

  export class OauthAuthorizeConsentOauthAuthorizeConsentPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<OauthAuthorizeConsentOauthAuthorizeConsentPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type OauthAuthorizeOauthAuthorizeGetRequest = {
    responseType: string;
    clientId: string;
    redirectUri: string;
    codeChallenge: string;
    codeChallengeMethod: string;
    /** @default "tools.read" */
    scope?: string;
    state?: string;
    handoff?: string;
  };

  export class OauthAuthorizeOauthAuthorizeGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<OauthAuthorizeOauthAuthorizeGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type OauthIntrospectOauthIntrospectPostRequest = {
    contentType: ContentType;
    xInternalTs?: string;
    xInternalSig?: string;
    token: string;
  };

  export class OauthIntrospectOauthIntrospectPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<OauthIntrospectOauthIntrospectPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type OauthRevokeOauthRevokePostRequest = {
    contentType: ContentType;
    token: string;
    clientId?: string;
  };

  export class OauthRevokeOauthRevokePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<OauthRevokeOauthRevokePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type OauthTokenOauthTokenPostRequest = {
    contentType: ContentType;
    grantType?: string;
    code?: string;
    codeVerifier?: string;
    redirectUri?: string;
    refreshToken?: string;
    clientId?: string;
  };

  export class OauthTokenOauthTokenPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<OauthTokenOauthTokenPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
