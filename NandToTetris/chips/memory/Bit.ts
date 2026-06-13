import { Bool } from "../../types.ts";
import { Mux } from "../basic/index.ts";
import { DFF } from "./DFF.ts";

export class Bit {
  private dff = new DFF();
  private out: Bool = 0; // ← guardamos out para recircular

  tick(in_: Bool, load: Bool, clock: Bool): Bool {
    const m = Mux(this.out, in_, load);
    this.out = this.dff.tick(m, clock);
    return this.out;
  }
}
