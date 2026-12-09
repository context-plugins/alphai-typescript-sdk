<!-- Generated file — do not edit; regenerated with the SDK. -->

# Calendar — operations

Accessor: `client.calendar` · Source: `src/resources/calendar.ts` · 2 operations · Request and error types: namespace `Calendar`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `alphaai`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getApiCalendar

- **Signature**: `getApiCalendar(request?: Calendar.GetApiCalendarRequest, options?: RequestOptions): ApiPromise<CalendarEvents, Calendar.GetApiCalendarError>`
- **Wire**: `GET /api/calendar/`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CalendarEvents`
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `Calendar.GetApiCalendarError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendar.GetApiCalendarRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fromDate` | `query` | `from_date` | `string` | no |
| `toDate` | `query` | `to_date` | `string` | no |
| `eventKey` | `query` | `event_key` | `string` | no |
| `importance` | `query` | — | `ImportanceGetApiCalendar` | no |
| `country` | `query` | — | `CountryGetApiCalendar` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImportanceGetApiCalendar` | `importanceGetApiCalendarSchema` | `src/models/importance-get-api-calendar.ts` |
| `CountryGetApiCalendar` | `countryGetApiCalendarSchema` | `src/models/country-get-api-calendar.ts` |
| `CalendarEvents` | `calendarEventsSchema` | `src/models/calendar-events.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getApiCalendarEarnings

- **Signature**: `getApiCalendarEarnings(request?: Calendar.GetApiCalendarEarningsRequest, options?: RequestOptions): ApiPromise<EarningsCalendar, Calendar.GetApiCalendarEarningsError>`
- **Wire**: `GET /api/calendar/earnings/`
- **Auth**: `apiKey`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EarningsCalendar`
- **Error**: `AlphaaiError` with `kind: "api"`, an instance of `Calendar.GetApiCalendarEarningsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendar.GetApiCalendarEarningsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fromDate` | `query` | `from_date` | `string` (date) | no |
| `toDate` | `query` | `to_date` | `string` (date) | no |
| `ticker` | `query` | — | `string` | no |
| `sector` | `query` | — | `string` | no |
| `detail` | `query` | — | `DetailGetApiCalendarEarnings` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetailGetApiCalendarEarnings` | `detailGetApiCalendarEarningsSchema` | `src/models/detail-get-api-calendar-earnings.ts` |
| `EarningsCalendar` | `earningsCalendarSchema` | `src/models/earnings-calendar.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

