import { Bool16 } from "../../types.ts";
import { And } from "./And.ts";

export function And16(a: Bool16, b: Bool16) {
  return a.map((a, i) => And(a, b[i])) as Bool16;
}
