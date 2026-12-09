<!-- Generated file — do not edit; regenerated with the SDK. -->

# Radar — operations

Accessor: `client.radar` · Source: `src/resources/radar.ts` · 1 operation · Request and error types: namespace `Radar`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRadarSnapshot

- **Signature**: `getRadarSnapshot(request?: Radar.GetRadarSnapshotRequest, options?: RequestOptions): ApiPromise<SnapshotPreviewDto, Radar.GetRadarSnapshotError>`
- **Wire**: `GET /api/signals/snapshot/`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SnapshotPreviewDto`
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `Radar.GetRadarSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error409"` [409] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Radar.GetRadarSnapshotRequest` (13):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `window` | `query` | — | `WindowGetRadarSnapshot` | no | — |
| `scope` | `query` | — | `ScopeGetRadarSnapshot` | no | — |
| `market` | `query` | — | `MarketGetRadarSnapshot` | no | — |
| `ticker` | `query` | — | `string` | no | — |
| `tickers` | `query` | — | `string` | no | — |
| `search` | `query` | — | `string` | no | — |
| `sort` | `query` | — | `Sort2GetRadarSnapshot` | no | — |
| `order` | `query` | — | `OrderGetRadarSnapshot` | no | — |
| `sentiment` | `query` | — | `Sentiment1GetRadarSnapshot` | no | — |
| `minZ` | `query` | `min_z` | `number` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `cursor` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `WindowGetRadarSnapshot` | `windowGetRadarSnapshotSchema` | `src/models/window-get-radar-snapshot.ts` |
| `ScopeGetRadarSnapshot` | `scopeGetRadarSnapshotSchema` | `src/models/scope-get-radar-snapshot.ts` |
| `MarketGetRadarSnapshot` | `marketGetRadarSnapshotSchema` | `src/models/market-get-radar-snapshot.ts` |
| `Sort2GetRadarSnapshot` | `sort2GetRadarSnapshotSchema` | `src/models/sort2-get-radar-snapshot.ts` |
| `OrderGetRadarSnapshot` | `orderGetRadarSnapshotSchema` | `src/models/order-get-radar-snapshot.ts` |
| `Sentiment1GetRadarSnapshot` | `sentiment1GetRadarSnapshotSchema` | `src/models/sentiment1-get-radar-snapshot.ts` |
| `SnapshotPreviewDto` | `snapshotPreviewDtoSchema` | `src/models/snapshot-preview-dto.ts` |

