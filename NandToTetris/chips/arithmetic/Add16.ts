import { Bool, Bool16 } from "../../types.ts";
import { FullAdder } from "./FullAdder.ts";

export function Add16(a: Bool16, b: Bool16): Bool16 {
  const add = [];
  let c: Bool = 0;

  for (let i = 15; i >= 0; i--) {
    const [s, _c] = FullAdder(c, a[i], b[i]);
    c = _c;
    add.unshift(s);
  }

  return [...add] as Bool16;
}
