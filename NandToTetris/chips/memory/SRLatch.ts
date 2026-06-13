import { Bool } from "../../types.ts";

/**
 * SR-Latch modelado con álgebra booleana cerrada (no desde NAND).
 *
 * Nand2Tetris trata al DFF como primitiva y no construye los chips de
 * memoria desde compuertas. Acá hacemos lo mismo con el SR-Latch:
 * derivamos la salida directo desde su tabla de verdad.
 *
 * Tabla de verdad (interfaz activa-alta):
 *   set | reset | acción     | q_nuevo
 *    1  |   0   | Set        |   1
 *    0  |   1   | Reset      |   0
 *    0  |   0   | Hold       |   q_viejo
 *    1  |   1   | Prohibido  |   (mantenemos q_viejo, caso indefinido)
 *
 * De ahí sale la ecuación:
 *   q_nuevo = set OR (q_viejo AND NOT reset)
 *
 * El feedback eléctrico queda implícito en `this.q`: el "q_viejo" de
 * la fórmula es el estado guardado del tick anterior.
 *
 * Estado inicial: q=0, nQ=1 (latch reseteado por defecto).
 */
export class SRLatch {
  private q: Bool = 0;

  tick(set: Bool, reset: Bool): [Bool, Bool] {
    this.q = (set || (this.q && !reset)) ? 1 : 0;
    return [this.q, this.q ? 0 : 1];
  }
}