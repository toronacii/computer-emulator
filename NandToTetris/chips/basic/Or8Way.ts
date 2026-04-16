import { Bool8 } from "../../types.ts";
import { Or } from "./Or.ts";

export function Or8Way(a: Bool8) {
  return a.reduce((acc, bit) => Or(acc, bit), 0);
}
