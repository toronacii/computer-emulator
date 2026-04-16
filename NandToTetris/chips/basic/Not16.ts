import { Bool16 } from "../../types.ts";
import { Not } from "./Not.ts";

export function Not16(a: Bool16) {
  return a.map(Not) as Bool16;
}
