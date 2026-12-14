import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { kindSchema, type Kind } from "../kind.js";

export type KindRadarFilingContext = Kind;

export const kindRadarFilingContextSchema: Schema<KindRadarFilingContext> = s.of<KindRadarFilingContext>(
  s.union([s.lazy(() => kindSchema)]),
);
