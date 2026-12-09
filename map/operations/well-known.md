<!-- Generated file — do not edit; regenerated with the SDK. -->

# WellKnown — operations

Accessor: `client.wellKnown` · Source: `src/resources/well-known.ts` · 4 operations · Request types: namespace `WellKnown`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### oauthAuthorizationServerWellKnownOauthAuthorizationServerGet

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthAuthorizationServerWellKnownOauthAuthorizationServerGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /.well-known/oauth-authorization-server`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### oauthAuthorizationServerWellKnownOauthAuthorizationServerMcpGet

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthAuthorizationServerWellKnownOauthAuthorizationServerMcpGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /.well-known/oauth-authorization-server/mcp`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### oauthProtectedResourceWellKnownOauthProtectedResourceGet

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthProtectedResourceWellKnownOauthProtectedResourceGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /.well-known/oauth-protected-resource`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### oauthProtectedResourceWellKnownOauthProtectedResourceMcpGet

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oauthProtectedResourceWellKnownOauthProtectedResourceMcpGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /.well-known/oauth-protected-resource/mcp`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlphaaiError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

