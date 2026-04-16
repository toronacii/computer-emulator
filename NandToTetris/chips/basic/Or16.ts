import { Bool16 } from "../../types.ts";
import { Or } from "./Or.ts";

export function Or16(a: Bool16, b: Bool16) {
  return a.map((a, i) => Or(a, b[i])) as Bool16;
}
