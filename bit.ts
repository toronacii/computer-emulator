import { Bit } from "./NandToTetris/chips/memory/Bit.ts";
import { Bool } from "./NandToTetris/types.ts";

let clock: Bool = 0;
  setInterval(() => {
    clock = clock === 0 ? 1 : 0;
  }, 500);

  let load: Bool = 0;
  setInterval(() => {
    load = load === 0 ? 1 : 0;
  }, 2000);

  let input: Bool = 0;
  setInterval(() => {
    input = input === 0 ? 1 : 0;
    console.log(`Input: ${input}, Load: ${load}`);
  }, 1000);

  setInterval(() => {
    const output = Bit(input, load, clock);
    console.log(`Clock: ${clock}, Output: ${output}`);
  }, 100);