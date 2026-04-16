import { Bool } from "../../types.ts";
import { Nand } from "./Nand.ts";
import { Not } from "./Not.ts";

export function And(a: Bool, b: Bool) {
  return Not(Nand(a, b));
}
