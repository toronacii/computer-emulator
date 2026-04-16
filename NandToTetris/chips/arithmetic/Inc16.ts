import { Bool16 } from "../../types.ts";
import { Add16 } from "./Add16.ts";

export function Inc16(a: Bool16): Bool16 {
  const one = [...Array(15).fill(0), 1] as Bool16;
  return Add16(a, one);
}
