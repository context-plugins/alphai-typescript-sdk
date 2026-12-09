import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Expected session when the source states one, never an exact time. */
export const Session = {
  BeforeOpen: "before_open",
  AfterClose: "after_close",
} as const;
export type Session = (typeof Session)[keyof typeof Session] | (string & {});

export const sessionSchema: EnumSchema<Session> = s.enumOf<Session>(Session);
