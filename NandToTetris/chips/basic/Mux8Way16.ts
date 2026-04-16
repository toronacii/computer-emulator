import { Bool16, Bool3 } from "../../types.ts";
import { Mux16 } from "./Mux16.ts";
import { Mux4Way16 } from "./Mux4Way16.ts";

export function Mux8Way16(
  a: Bool16,
  b: Bool16,
  c: Bool16,
  d: Bool16,
  e: Bool16,
  f: Bool16,
  g: Bool16,
  h: Bool16,
  s: Bool3
) {
  const [s0, s1, s2] = s;

  const muxA = Mux4Way16(a, b, c, d, [s1, s2]);
  const muxB = Mux4Way16(e, f, g, h, [s1, s2]);

  return Mux16(muxA, muxB, s0);
}
