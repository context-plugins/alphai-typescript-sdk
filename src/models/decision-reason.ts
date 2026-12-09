import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Why the event got its `decision`, taken from the largest sale that set it. With `plan_like`:
 * `plan_10b5_1` (the 10b5-1 checkbox, or a footnote that places the sale under a pre-arranged plan,
 * so it can appear with `is_10b5_1: false`), `tax_withholding` (shares sold to pay the tax on
 * vesting), `exercise_cover` (the sale covers the cost of an option exercise and its tax),
 * `stated_non_discretionary` (a footnote says the sale was automatic or outside the insider's
 * discretion). With `discretionary`: `open_market` (no plan or paperwork explains the sale: nothing
 * in the filing points to one, or the sale is far larger than what vested or was exercised),
 * `exercise_and_sell` (options exercised and the exercised shares sold, beyond what covering the
 * exercise needs), `sold_all_vested` (the shares sold plus those withheld for tax cover everything
 * that vested). With `unknown`: `partial_vest_sale` (part of the newly vested shares sold, more
 * than the tax alone would need, or on top of tax already withheld), `cover_ambiguous` (the sale
 * could be an exercise cover at a high tax rate or a choice), `mixed_acquisitions` (the filing both
 * vests shares and exercises options, so the sale cannot be tied to either), `price_disputed` (the
 * filed price failed our price check, so the arithmetic is not trusted), `no_lines` (we do not hold
 * the rest of the filing). `null` when `decision` is `null`, and for an `unknown` sale with no
 * reason recorded., Why the event got its `decision`; the same values and meanings as the feed's
 * `InsiderEvent.decision_reason`.
 */
export const DecisionReason = {
  Plan10B51: "plan_10b5_1",
  TaxWithholding: "tax_withholding",
  ExerciseCover: "exercise_cover",
  StatedNonDiscretionary: "stated_non_discretionary",
  OpenMarket: "open_market",
  ExerciseAndSell: "exercise_and_sell",
  SoldAllVested: "sold_all_vested",
  PartialVestSale: "partial_vest_sale",
  CoverAmbiguous: "cover_ambiguous",
  MixedAcquisitions: "mixed_acquisitions",
  PriceDisputed: "price_disputed",
  NoLines: "no_lines",
} as const;
export type DecisionReason = (typeof DecisionReason)[keyof typeof DecisionReason] | (string & {});

export const decisionReasonSchema: EnumSchema<DecisionReason> = s.enumOf<DecisionReason>(DecisionReason);
