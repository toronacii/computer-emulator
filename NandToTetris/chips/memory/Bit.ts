// import { Bit as PrimitiveBit } from "../../types.ts";
// import { Mux } from "../basic/Mux.ts";
// import { createDFF } from "./DFF.ts";

// export function createBit() {
//   const dff = createDFF();
//   let m: PrimitiveBit = 0; 

//   return function Bit(a: PrimitiveBit, load: PrimitiveBit): PrimitiveBit {
//     const dffA = dff(m);
//     m = Mux(dffA, a, load);
//     return dffA;
//   };
// }

import { Bool } from "../../types.ts";
import { Mux } from "../basic/Mux.ts";
import { DFF } from "./DFF.ts";

export class Bit {
  private dff = new DFF();

  tick(a: Bool, load: Bool, clock: Bool) {
    const dffValue = new DFF().tick(a, clock);
    const m = Mux(dffValue, a, load);
    return this.dff.tick(m, clock);
  }
}