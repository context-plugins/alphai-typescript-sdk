import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Calendar } from "./resources/calendar.js";
import { CoverageApi } from "./resources/coverage-api.js";
import { News } from "./resources/news.js";
import { OAuth } from "./resources/oauth.js";
import { Radar } from "./resources/radar.js";
import { Stories } from "./resources/stories.js";
import { Symbols } from "./resources/symbols.js";
import { WellKnown } from "./resources/well-known.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Operations tagged calendar across 2 of this provider's published API definitions:
 * alphaai-openapi.yml, alphaai-rest-openapi.yaml. Each path carries the servers of the definition
 * it was published in., Operations tagged coverage across 2 of this provider's published API
 * definitions: alphaai-openapi.yml, alphaai-rest-openapi.yaml. Each path carries the servers of the
 * definition it was published in., Operations tagged news across 2 of this provider's published API
 * definitions: alphaai-openapi.yml, alphaai-rest-openapi.yaml. Each path carries the servers of the
 * definition it was published in., Operations tagged radar across 2 of this provider's published
 * API definitions: alphaai-openapi.yml, alphaai-rest-openapi.yaml. Each path carries the servers of
 * the definition it was published in., Operations tagged stories across 2 of this provider's
 * published API definitions: alphaai-openapi.yml, alphaai-rest-openapi.yaml. Each path carries the
 * servers of the definition it was published in., Operations tagged symbols across 2 of this
 * provider's published API definitions: alphaai-openapi.yml, alphaai-rest-openapi.yaml. Each path
 * carries the servers of the definition it was published in.
 */
export class AlphaaiClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #calendar?: Calendar;
  #coverageApi?: CoverageApi;
  #news?: News;
  #oAuth?: OAuth;
  #radar?: Radar;
  #stories?: Stories;
  #symbols?: Symbols;
  #wellKnown?: WellKnown;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "ALPHAAI_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AlphaaiClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Scheduled US macro releases (FOMC, CPI, jobs, GDP, PCE…).
   */
  get calendar(): Calendar {
    return (this.#calendar ??= new Calendar(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * What each data source holds — from when, how dense, with which caveats.
   */
  get coverageApi(): CoverageApi {
    return (this.#coverageApi ??= new CoverageApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Relevance-scored, ticker-linked news.
   */
  get news(): News {
    return (this.#news ??= new News(this.#rawClient, this.#servers, this.#auth));
  }

  get oAuth(): OAuth {
    return (this.#oAuth ??= new OAuth(this.#rawClient, this.#servers));
  }

  /**
   * Descriptive news activity and supporting headlines.
   */
  get radar(): Radar {
    return (this.#radar ??= new Radar(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Market events covered by two or more publishers, summarised from their sources.
   */
  get stories(): Stories {
    return (this.#stories ??= new Stories(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Active equity, crypto, and foreign symbols (tickers).
   */
  get symbols(): Symbols {
    return (this.#symbols ??= new Symbols(this.#rawClient, this.#servers, this.#auth));
  }

  get wellKnown(): WellKnown {
    return (this.#wellKnown ??= new WellKnown(this.#rawClient, this.#servers));
  }
}
