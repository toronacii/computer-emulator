import { Bool, Bool2 } from "../../types.ts";
import { Xor, And } from "../basic/index.ts";

export function HalfAdder(a: Bool, b: Bool): Bool2 {
    return [
      Xor(a, b),
      And(a, b),
    ];
}