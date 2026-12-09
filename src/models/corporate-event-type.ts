import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * What a document is about, first of all. One type per row; other events the same document reports
 * are in `event.also`. `earnings` — a results release (its numbers are in the `earnings` block of
 * the article, not here); `earnings_date` — the date of an upcoming report or call;
 * `guidance_update` — an outlook raised, lowered, reaffirmed, withdrawn or initiated; `exec_change`
 * — an officer or director appointed or leaving; `m_and_a` — an acquisition, merger or divestiture;
 * `offering` — a sale of shares, units, warrants or convertible notes (dilution); `debt_financing`
 * — a loan, credit facility or non-convertible notes; `dividend`; `buyback`; `contract_award` — a
 * customer contract, order, licence or supply agreement; `stock_split` (forward or reverse);
 * `listing_notice` — an exchange deficiency notice, regained compliance, delisting or transfer;
 * `shareholder_vote` — results of a shareholder meeting; `bankruptcy`; `restructuring` — layoffs or
 * an exit plan with charges; `clinical_regulatory` — trial data or a regulator's decision on a
 * product; `other` — none of the above.
 */
export const CorporateEventType = {
  Earnings: "earnings",
  EarningsDate: "earnings_date",
  ExecChange: "exec_change",
  MAndA: "m_and_a",
  Offering: "offering",
  DebtFinancing: "debt_financing",
  Dividend: "dividend",
  Buyback: "buyback",
  ContractAward: "contract_award",
  GuidanceUpdate: "guidance_update",
  StockSplit: "stock_split",
  ListingNotice: "listing_notice",
  ShareholderVote: "shareholder_vote",
  Bankruptcy: "bankruptcy",
  Restructuring: "restructuring",
  ClinicalRegulatory: "clinical_regulatory",
  Other: "other",
} as const;
export type CorporateEventType = (typeof CorporateEventType)[keyof typeof CorporateEventType] | (string & {});

export const corporateEventTypeSchema: EnumSchema<CorporateEventType> =
  s.enumOf<CorporateEventType>(CorporateEventType);
