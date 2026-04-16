import { Bool } from "../../types.ts";
import { And } from "./And.ts";
import { Not } from "./Not.ts";
import { Or } from "./Or.ts";

export function Xor(a: Bool, b: Bool) {
  return Or(And(a, Not(b)), And(Not(a), b));
}
