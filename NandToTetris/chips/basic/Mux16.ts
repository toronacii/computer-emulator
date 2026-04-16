import { Bool16, Bool } from "../../types.ts";
import { Mux } from "./Mux.ts";

export function Mux16(a: Bool16, b: Bool16, s: Bool) {
  return a.map((a, i) => Mux(a, b[i], s)) as Bool16;
}
