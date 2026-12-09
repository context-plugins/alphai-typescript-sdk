import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Token of the form `ak_live_<random>`. Issued from `/account/api-keys` on the website. Send as
   * `Authorization: Bearer …`.
   *
   * @remarks
   * Unset, it is read from `ALPHAAI_API_KEY`.
   */
  readonly apiKey?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /** Production (API host — key required) */
    default?: {
      baseUrl?: string;
    };
    /** Production (API host — key required) */
    secondary?: {
      baseUrl?: string;
      /** @default "www.example.com" */
      defaultHost?: string;
    };
  };
};
