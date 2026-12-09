<!-- Generated file — do not edit; regenerated with the SDK. -->

# OAuth — operations

Accessor: `client.oAuth` · Source: `src/resources/oauth.ts` · 8 operations · Request and error types: namespace `OAuth`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### internalListUserGrantsOauthInternalUsersUserIdGrantsGet

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `internalListUserGrantsOauthInternalUsersUserIdGrantsGet(request: OAuth.InternalListUserGrantsOauthInternalUsersUserIdGrantsGetRequest, options?: RequestOptions): ApiPromise<unknown, OAuth.InternalListUserGrantsOauthInternalUsersUserIdGrantsGetError>`
- **Wire**: `GET /oauth/internal/users/{user_id}/grants`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `OAuth.InternalListUserGrantsOauthInternalUsersUserIdGrantsGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OAuth.InternalListUserGrantsOauthInternalUsersUserIdGrantsGetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `path` | `user_id` | `number` | yes |
| `xInternalTs` | `header` | `X-Internal-Ts` | `string` | no |
| `xInternalSig` | `header` | `X-Internal-Sig` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### internalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDelete

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `internalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDelete(request: OAuth.InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteRequest, options?: RequestOptions): ApiPromise<unknown, OAuth.InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteError>`
- **Wire**: `DELETE /oauth/internal/users/{user_id}/grants/{client_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `OAuth.InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OAuth.InternalRevokeUserGrantOauthInternalUsersUserIdGrantsClientIdDeleteRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `path` | `user_id` | `number` | yes |
| `clientId` | `path` | `client_id` | `string` | yes |
| `xInternalTs` | `header` | `X-Internal-Ts` | `string` | no |
| `xInternalSig` | `header` | `X-Internal-Sig` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### oauthAuthorizeConsentOauthAuthorizeConsentPost

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthAuthorizeConsentOauthAuthorizeConsentPost(request: OAuth.OauthAuthorizeConsentOauthAuthorizeConsentPostRequest, options?: RequestOptions): ApiPromise<unknown, OAuth.OauthAuthorizeConsentOauthAuthorizeConsentPostError>`
- **Wire**: `POST /oauth/authorize/consent`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `OAuth.OauthAuthorizeConsentOauthAuthorizeConsentPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OAuth.OauthAuthorizeConsentOauthAuthorizeConsentPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contentType` | `header` | `Content-Type` | `ContentType` | yes |
| `intent` | `form` | — | `string` | yes |
| `csrf` | `form` | — | `string` | yes |
| `decision` | `form` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContentType` | `contentTypeSchema` | `src/models/content-type.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### oauthAuthorizeOauthAuthorizeGet

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthAuthorizeOauthAuthorizeGet(request: OAuth.OauthAuthorizeOauthAuthorizeGetRequest, options?: RequestOptions): ApiPromise<unknown, OAuth.OauthAuthorizeOauthAuthorizeGetError>`
- **Wire**: `GET /oauth/authorize`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `OAuth.OauthAuthorizeOauthAuthorizeGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OAuth.OauthAuthorizeOauthAuthorizeGetRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `responseType` | `query` | `response_type` | `string` | yes | — |
| `clientId` | `query` | `client_id` | `string` | yes | — |
| `redirectUri` | `query` | `redirect_uri` | `string` | yes | — |
| `codeChallenge` | `query` | `code_challenge` | `string` | yes | — |
| `codeChallengeMethod` | `query` | `code_challenge_method` | `string` | yes | — |
| `scope` | `query` | — | `string` | no | `"tools.read"` |
| `state` | `query` | — | `string` | no | — |
| `handoff` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### oauthIntrospectOauthIntrospectPost

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthIntrospectOauthIntrospectPost(request: OAuth.OauthIntrospectOauthIntrospectPostRequest, options?: RequestOptions): ApiPromise<unknown, OAuth.OauthIntrospectOauthIntrospectPostError>`
- **Wire**: `POST /oauth/introspect`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `OAuth.OauthIntrospectOauthIntrospectPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OAuth.OauthIntrospectOauthIntrospectPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contentType` | `header` | `Content-Type` | `ContentType` | yes |
| `xInternalTs` | `header` | `X-Internal-Ts` | `string` | no |
| `xInternalSig` | `header` | `X-Internal-Sig` | `string` | no |
| `token` | `form` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContentType` | `contentTypeSchema` | `src/models/content-type.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### oauthRegisterOauthRegisterPost

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthRegisterOauthRegisterPost(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `POST /oauth/register`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### oauthRevokeOauthRevokePost

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthRevokeOauthRevokePost(request: OAuth.OauthRevokeOauthRevokePostRequest, options?: RequestOptions): ApiPromise<unknown, OAuth.OauthRevokeOauthRevokePostError>`
- **Wire**: `POST /oauth/revoke`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `OAuth.OauthRevokeOauthRevokePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OAuth.OauthRevokeOauthRevokePostRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contentType` | `header` | `Content-Type` | `ContentType` | yes |
| `token` | `form` | — | `string` | yes |
| `clientId` | `form` | `client_id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContentType` | `contentTypeSchema` | `src/models/content-type.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### oauthTokenOauthTokenPost

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthTokenOauthTokenPost(request: OAuth.OauthTokenOauthTokenPostRequest, options?: RequestOptions): ApiPromise<unknown, OAuth.OauthTokenOauthTokenPostError>`
- **Wire**: `POST /oauth/token`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `OAuth.OauthTokenOauthTokenPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OAuth.OauthTokenOauthTokenPostRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contentType` | `header` | `Content-Type` | `ContentType` | yes |
| `grantType` | `form` | `grant_type` | `string` | no |
| `code` | `form` | — | `string` | no |
| `codeVerifier` | `form` | `code_verifier` | `string` | no |
| `redirectUri` | `form` | `redirect_uri` | `string` | no |
| `refreshToken` | `form` | `refresh_token` | `string` | no |
| `clientId` | `form` | `client_id` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContentType` | `contentTypeSchema` | `src/models/content-type.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

