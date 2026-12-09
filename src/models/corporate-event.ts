import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { corporateEventFactSchema, type CorporateEventFact } from "./corporate-event-fact.js";
import { corporateEventTypeSchema, type CorporateEventType } from "./corporate-event-type.js";
import { corporateSecondaryEventSchema, type CorporateSecondaryEvent } from "./corporate-secondary-event.js";

/**
 * The corporate event an SEC 8-K, a 6-K earnings release or a PR Newswire release reports: a type,
 * who the issuer is in it, and facts quoted from the document. Every quoted value is searched for
 * in the document's text before it is published; a value that is not found there is withheld, and
 * `verified` says whether that happened. A type settled by the 8-K item alone (`shareholder_vote`
 * for item 5.07, `bankruptcy` for 1.03, `restructuring` for 2.05, `listing_notice` for 3.01) has no
 * facts. AI-generated from the document; check the filing before acting on a number.
 */
export type CorporateEvent = {
  type: CorporateEventType;
  /**
   * How far the event has gone, for `m_and_a` (`announced`, `definitive`, `completed`,
   * `terminated`) and `offering` (`proposed`, `priced`, `closed`, `terminated`). A copy of the
   * `stage` fact; `null` for the other types or when the document does not say.
   */
  stage?: string | null;
  role?: unknown;
  /**
   * The other party, as named in the document: the target when `role` is `acquirer`, the buyer when
   * it is `target` or `seller`, the customer or supplier of a contract. A copy of the
   * `counterparty` fact; `null` when there is none or the name was not found in the text.
   */
  counterparty?: string | null;
  /**
   * The facts of the event, each quoted from the document. Which names can appear depends on `type`
   * (see `CorporateEventFact.name`). May be empty: the type is published even when no fact could be
   * quoted.
   */
  facts: CorporateEventFact[];
  /**
   * `true` when nothing was withheld: every quoted fact was found in the document and every
   * enumerated one is a known value. `false` when at least one fact was dropped by that check, or
   * while the facts are still being read (the row then carries the type and an empty `facts`). The
   * facts that ARE present have all passed the check either way.
   */
  verified: boolean;
  /**
   * Other events the same document reports, each with its own type and facts — typically a
   * dividend, a buyback or a guidance change inside an earnings release. `event_type=` matches
   * these too. Empty when the document reports one event. Since 2026-11-16 an entry may repeat
   * `type` for one more PART of the same event: each further note or loan tranche
   * (`debt_financing`), offering (`offering`) or executive (`exec_change`) of the document is its
   * own entry with its own facts, the first part being the event itself.
   */
  also: CorporateSecondaryEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const corporateEventSchema: Schema<CorporateEvent> = s.object<CorporateEvent>(
  {
    type: corporateEventTypeSchema,
    stage: s.optionalNullable(s.string()),
    role: s.optional(s.unknown()),
    counterparty: s.optionalNullable(s.string()),
    facts: s.array(s.lazy(() => corporateEventFactSchema)),
    verified: s.boolean(),
    also: s.array(s.lazy(() => corporateSecondaryEventSchema)),
  },
  { additionalProperties: s.json() },
);
