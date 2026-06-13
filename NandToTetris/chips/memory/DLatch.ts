import { Bool } from "../../types.ts";
import { And, Not } from "../basic/index.ts";
import { SRLatch } from "./SRLatch.ts";

/**
 * D-Latch: memoria de 1 bit transparente cuando `enable=1`.
 *
 * Construido encima del SRLatch usando compuertas combinacionales
 * reales (And y Not). A diferencia del SRLatch, expone una sola
 * entrada de dato (`in`) y una señal de control (`enable`).
 *
 * Tabla de verdad:
 *   enable | in | set (in AND enable) | reset (¬in AND enable) | acción       | q
 *      0   |  0 |          0          |           0            | Hold         | q_viejo
 *      0   |  1 |          0          |           0            | Hold         | q_viejo
 *      1   |  0 |          0          |           1            | Reset        |   0
 *      1   |  1 |          1          |           0            | Set          |   1
 *
 * Las dos verdades clave:
 *
 * 1. `enable=0` → **OPACO**: las dos AND apagan a 0, el SRLatch queda
 *    en "Hold" y `in` puede cambiar todo lo que quiera sin afectar a
 *    `q`. Acá es donde el chip "recuerda".
 *
 * 2. `enable=1` → **TRANSPARENTE**: `q` sigue a `in` en tiempo real.
 *    Si `in=1` → set, si `in=0` → reset.
 *
 * Es **level-triggered**: reacciona al NIVEL de `enable`, no al
 * flanco. Mientras `enable=1` dure, cualquier cambio en `in` se
 * propaga a `q`. Esta es la limitación que el DFF resolverá usando
 * dos DLatch con enable invertido (master-slave).
 *
 * Estado: no tiene estado propio. Toda la memoria vive en el SRLatch
 * interno que se crea una sola vez en el constructor.
 */
export class DLatch {
  private srLatch = new SRLatch();

  tick(in_: Bool, enable: Bool): [Bool, Bool] {
    const set = And(in_, enable);
    const reset = And(Not(in_), enable);
    return this.srLatch.tick(set, reset);
  }
}