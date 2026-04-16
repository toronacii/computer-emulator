import { Bool } from "../../types.ts";
import { Nand } from "../basic/Nand.ts";
import { Not } from '../basic/Not.ts';

export function SRLatch(set: Bool, reset: Bool): [Bool, Bool] {
  const nQ = Nand(set, Nand(reset, 1));
  const q = Nand(reset, nQ);
  return [q, nQ];
}

// export function DFF(a: Bool, clock: Bool) {
//   const set = Nand(a, clock);
//   const reset = Nand(Nand(a, 1), clock);

//   const [l] = SRLatch(set, reset);

//   return l;
// }

// export class SRLatch {
//   // private prevNQ: Bool = 0;

//   generate(set: Bool, reset: Bool) {
//     const nQ = Nand(set, Nand(reset, 1))
//     const q = Nand(reset, nQ)

//     // const q = Nand(reset, this.prevNQ)
//     // const nQ = Nand(set, q)

//     // this.prevNQ = nQ;

//     return [q, nQ]
//   }
// } 

export class DFF {
  private value: Bool = 0;
  private lastClock: Bool = 0;

  tick(a: Bool, clock: Bool) {
    if (clock === 1 && this.lastClock === 0) {
      this.value = a;
    }
    
    this.lastClock = clock;
    
    return this.value;
  }
}
