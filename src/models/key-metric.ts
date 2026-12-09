import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { basisSchema, type Basis } from "./basis.js";

export type KeyMetric = {
  name?: string;
  /**
   * The figure exactly as the filing printed it — this is the string that was verified against the
   * document, so a table in millions arrives as `$19,345` and a press-release line as `$6.76
   * billion`. Use the three companions below to compute.
   */
  value?: string;
  basis?: Basis;
  priorYear?: string | null;
  priorQuarter?: string | null;
  yoyChange?: string | null;
  qoqChange?: string | null;
  /**
   * `value` as a number at the face scale it was printed, sign applied (`$(5,396)` → -5396). Null
   * when `value` carries no figure. The amount in base units is `numeric` × the `scale` multiplier
   * (thousands 1e3, millions 1e6, billions 1e9).
   */
  numeric?: number | null;
  /**
   * ISO-style currency code (`USD`, `EUR`, `TWD`, `CNY`, …), `pct` for a percentage, `bp` for basis
   * points, null for a plain count (shares, units, multiples).
   */
  unit?: string | null;
  scale?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyMetricSchema: Schema<KeyMetric> = s.object<KeyMetric>(
  {
    name: s.optional(s.string()),
    value: s.optional(s.string()),
    basis: s.optional(s.lazy(() => basisSchema)),
    priorYear: s.optionalNullable(s.string()),
    priorQuarter: s.optionalNullable(s.string()),
    yoyChange: s.optionalNullable(s.string()),
    qoqChange: s.optionalNullable(s.string()),
    numeric: s.optionalNullable(s.float64()),
    unit: s.optionalNullable(s.string()),
    scale: s.optional(s.unknown()),
    _keysMap: {
      priorYear: "prior_year",
      priorQuarter: "prior_quarter",
      yoyChange: "yoy_change",
      qoqChange: "qoq_change",
    },
  },
  { additionalProperties: s.json() },
);
