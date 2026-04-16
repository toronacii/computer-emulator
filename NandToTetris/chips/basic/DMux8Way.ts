import { Bool, Bool3, Bool8 } from "../../types.ts";
import { DMux } from "./DMux.ts";
import { DMux4Way } from "./DMux4Way.ts";

export function DMux8Way(a: Bool, s: Bool3): Bool8 {
  const [s0, s1, s2] = s;
  const [_o1, _o2] = DMux(a, s0);

  const [o1, o2, o3, o4] = DMux4Way(_o1, [s1, s2]);
  const [o5, o6, o7, o8] = DMux4Way(_o2, [s1, s2]);

  return [o1, o2, o3, o4, o5, o6, o7, o8];
}
