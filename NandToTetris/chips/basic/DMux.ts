import { Bool, Bool2 } from "../../types.ts";
import { And } from "./And.ts";
import { Not } from "./Not.ts";

export function DMux(a: Bool, s: Bool): Bool2 {
  return [And(a, Not(s)), And(a, s)];
}
