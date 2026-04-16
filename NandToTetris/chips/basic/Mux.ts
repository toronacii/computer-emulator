import { Bool } from "../../types.ts";
import { And } from "./And.ts";
import { Not } from "./Not.ts";
import { Or } from "./Or.ts";

export function Mux(a: Bool, b: Bool, s: Bool) {
  return Or(And(a, Not(s)), And(b, s));
}

