import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * One fact of a corporate event. `value` is the document's own wording; the numeric fields are
 * parsed from it by AlphAI, so a number is never further from the document than the quote beside
 * it.
 */
export type CorporateEventFact = {
  /**
   * What the fact is. By event type — `exec_change`: `person_name`, `title`, `action`,
   * `effective_date`, `successor_name`, `predecessor_name`; `m_and_a`: `counterparty`, `seller`,
   * `deal_value`, `price_per_share`, `consideration`, `premium_pct`, `expected_close`, `stage`;
   * `offering`: `instrument`, `gross_proceeds`, `shares`, `price_per_share`, `coupon_pct`,
   * `maturity`, `upsized`, `use_of_proceeds`, `stage`; `debt_financing`: `instrument`, `amount`,
   * `interest_rate`, `maturity`, `lender`; `dividend`: `amount_per_share`, `currency`, `frequency`,
   * `kind`, `prior_amount_per_share`, `change_pct`, `record_date`, `payable_date`, `ex_date`;
   * `buyback`: `authorization_amount`, `authorization_shares`, `prior_authorization_amount`,
   * `is_increase`, `expires_at`, `pct_of_shares_outstanding`; `contract_award`: `counterparty`,
   * `value`, `duration`, `scope`; `guidance_update`: `metric`, `period`, `new_value`,
   * `prior_value`, `direction`; `stock_split`: `ratio`, `is_reverse`, `effective_date`;
   * `listing_notice`: `exchange`, `kind`, `rule`; `restructuring`: `headcount_reduction`,
   * `headcount_pct`, `charges`; `earnings_date`: `report_date`, `call_time`; `clinical_regulatory`:
   * `product`, `milestone`, `indication`. A fact appears only when the document states it;
   * percentages such as `premium_pct` or `pct_of_shares_outstanding` are never computed.
   */
  name: string;
  /**
   * The fact as the document words it (`$25 billion`, `Dec. 21, 2026`, `one-month term SOFR plus
   * 110 basis points`) — a quote, not a paraphrase. For the enumerated facts it is the normalized
   * value instead: `action` is one of `appointed`, `elected`, `resigned`, `retired`, `terminated`,
   * `interim`, `promoted`; `consideration` `cash`, `stock`, `mixed`; `direction` `raise`, `lower`,
   * `reaffirm`, `withdraw`, `initiate`, `narrow` (the company calls the range narrowed and neither
   * raised nor lowered; its midpoint may still move, so compare `new_value` with `prior_value`);
   * `frequency` `quarterly`, `monthly`, `semi-annual`, `annual`, `one-time`; dividend `kind`
   * `regular`, `special`, `initiation`, `increase`, `cut`, `suspension`; listing `kind`
   * `deficiency`, `regained_compliance`, `delisting`, `transfer`, `uplisting`; `milestone`
   * `topline_data`, `fda_approval`, `crl`, `pdufa_date`, `nda_submission`, `trial_start`,
   * `discontinuation`; `stage` as listed on `CorporateEvent.stage`; `is_increase`, `is_reverse`,
   * `upsized` `true` or `false`; `currency` a lowercase ISO code.
   */
  value: string;
  /**
   * The numeric value parsed from `value`, in the stated `scale` (`$340 million` → `340`, scale
   * `millions`; `$0.21` → `0.21`). The low end when `value` is a range. `null` for text, dates and
   * enumerated facts, and when the figure cannot be read without a guess.
   */
  number?: number | null;
  /**
   * The high end when `value` is a range (`$6.50 to $6.90` → `number` `6.5`, `number_high` `6.9`),
   * in the same `scale` as `number` (`$950 million to $1.1 billion` → `950` and `1100`,
   * `millions`); `null` for a single value.
   */
  numberHigh?: number | null;
  /**
   * Unit of `number`: an ISO 4217 currency code (`USD`, `EUR`, `GBP`, `CAD`, `AUD`, `CHF`, `HKD`,
   * …), `percent` or `bps` (basis points); `null` when the value states none, as for a share count.
   */
  unit?: string | null;
  /**
   * Multiplier the document states next to the figure: `thousands`, `millions`, `billions` or
   * `trillions`. `null` means `number` is the full figure.
   */
  scale?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const corporateEventFactSchema: Schema<CorporateEventFact> = s.object<CorporateEventFact>(
  {
    name: s.string(),
    value: s.string(),
    number: s.optionalNullable(s.float64()),
    numberHigh: s.optionalNullable(s.float64()),
    unit: s.optionalNullable(s.string()),
    scale: s.optionalNullable(s.string()),
    _keysMap: {
      numberHigh: "number_high",
    },
  },
  { additionalProperties: s.json() },
);
