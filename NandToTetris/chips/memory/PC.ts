import { Bool, Bool16 } from "../../types.ts";
import { Mux16 } from "../basic/Mux16.ts";
import { Inc16 } from "../arithmetic/Inc16.ts";
import { Register } from "./Register.ts";

/**
 * PC (Program Counter): contador de programa de 16 bits.
 *
 * Es un Register de 16 bits con 3 controles ordenados por prioridad:
 *   1. reset=1  → out se va a 0 (máxima prioridad)
 *   2. load=1   → out toma el valor de `in_` (salto)
 *   3. inc=1    → out = out + 1 (siguiente instrucción)
 *   4. ninguno  → out se mantiene
 *
 * ## Diagrama
 *
 *   out (recirc) ─┐
 *                 ├─▶ Mux16 ─▶ Mux16 ─▶ Mux16 ─▶ in ─▶│Register│─▶ out
 *   Inc16(out) ───┘     ▲        ▲        ▲           │load=1  │
 *                     inc       load     reset        │siempre │
 *                                                     └────────┘
 *
 * ## Cómo emerge la prioridad
 *
 * Los Mux están encadenados: el último gana. Por eso reset (último)
 * tiene prioridad máxima. Si reset=0, se respeta lo que decidió load.
 * Si load=0, se respeta lo que decidió inc.
 *
 * ## Por qué load=1 siempre en el Register interno
 *
 * Si los 3 controles externos están en 0, el Mux de inc elige `out`
 * (recircula). El Register "carga" el mismo valor que ya tenía →
 * efectivamente no cambia. La decisión de "no actualizar" está
 * implícita en recircular, no en apagar el load del Register.
 *
 * Estado inicial: out=0.
 */
export class PC {
  private register = new Register();
  private out: Bool16 = Array(16).fill(0) as Bool16;
  private readonly zero: Bool16 = Array(16).fill(0) as Bool16;

  tick(in_: Bool16, reset: Bool, load: Bool, inc: Bool, clock: Bool): Bool16 {
    // Cadena de Mux: del menos prioritario al más prioritario.
    const afterInc   = Mux16(this.out, Inc16(this.out), inc);
    const afterLoad  = Mux16(afterInc, in_, load);
    const afterReset = Mux16(afterLoad, this.zero, reset);

    // El Register siempre carga (load=1) porque ya decidimos qué
    // valor entrarle vía los Mux. Recircular se logra eligiendo
    // `out` en el Mux de inc cuando todos los controles son 0.
    this.out = this.register.tick(afterReset, 1, clock);
    return this.out;
  }
}
