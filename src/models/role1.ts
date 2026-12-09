import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The reporting company's side of the event: `acquirer`, `target` or `seller` in a deal (`seller`
 * when it sells a business, assets or a stake of its own, since 2026-11-16), `customer` or
 * `supplier` in a contract, `issuer` for its own securities and corporate actions. `null` when not
 * established.
 */
export const Role1 = {
  Issuer: "issuer",
  Acquirer: "acquirer",
  Target: "target",
  Seller: "seller",
  Customer: "customer",
  Supplier: "supplier",
  Other: "other",
} as const;
export type Role1 = (typeof Role1)[keyof typeof Role1] | (string & {});

export const role1Schema: EnumSchema<Role1> = s.enumOf<Role1>(Role1);
