import { Bool } from "../../types.ts";
import { Nand } from "./Nand.ts";

export function Not(a: Bool) {
  return Nand(a, a);
}

