import { Bool, Bool2 } from "../../types.ts";
import { Or } from "../basic/index.ts";
import { HalfAdder } from "./HalfAdder.ts";

export function FullAdder(a: Bool, b: Bool, c: Bool): Bool2 {

  const [s1, c1] = HalfAdder(a, b);
  const [sum, c2] = HalfAdder(s1, c);
  const carry = Or(c1, c2);

    return [
      sum,
      carry
    ];
}