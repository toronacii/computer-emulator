import { Bool } from "../../types.ts";

export function Nand(a: Bool, b: Bool): Bool {
  return (a === 1 && b === 1) ? 0 : 1;
}