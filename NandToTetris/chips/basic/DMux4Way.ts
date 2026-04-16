import { Bool, Bool2, Bool4 } from "../../types.ts";
import { DMux } from "./DMux.ts";

export function DMux4Way(a: Bool, s: Bool2): Bool4 {
  const [s0, s1] = s;

  const [_o1, _o2] = DMux(a, s0);

  const [o1, o2] = DMux(_o1, s1);
  const [o3, o4] = DMux(_o2, s1);

  return [o1, o2, o3, o4];
}
