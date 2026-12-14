import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ActionabilityBriefEventDto = string;

export const actionabilityBriefEventDtoSchema: Schema<ActionabilityBriefEventDto> =
  s.of<ActionabilityBriefEventDto>(s.union([s.string()]));
