import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { corporateEventFactSchema, type CorporateEventFact } from "./corporate-event-fact.js";
import { corporateEventTypeSchema, type CorporateEventType } from "./corporate-event-type.js";

/** Another event reported in the same document as the main one. */
export type CorporateSecondaryEvent = {
  type: CorporateEventType;
  /** The facts of this event, quoted from the document. */
  facts: CorporateEventFact[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const corporateSecondaryEventSchema: Schema<CorporateSecondaryEvent> =
  s.object<CorporateSecondaryEvent>(
    {
      type: corporateEventTypeSchema,
      facts: s.array(s.lazy(() => corporateEventFactSchema)),
    },
    { additionalProperties: s.json() },
  );
