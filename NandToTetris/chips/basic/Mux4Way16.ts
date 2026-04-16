import { Bool16, Bool2 } from "../../types.ts";
import { Mux16 } from "./Mux16.ts";

export function Mux4Way16(a: Bool16, b: Bool16, c: Bool16, d: Bool16, s: Bool2) {
  const muxA = Mux16(a, b, s[1]);
  const muxB = Mux16(c, d, s[1]);

  return Mux16(muxA, muxB, s[0]);
}
