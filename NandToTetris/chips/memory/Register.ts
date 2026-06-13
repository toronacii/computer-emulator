import { Bool, Bool16 } from "../../types.ts";
import { Bit } from "./Bit.ts";

/**
 * Register de 16 bits.
 *
 * Es **literalmente** 16 Bits en paralelo que comparten las señales
 * de control `load` y `clock`. Cada bit del bus `in_` se conecta a
 * su Bit correspondiente.
 *
 * ## Diagrama
 *
 *   in_[0] ──▶ Bit[0]  ──▶ out[0]
 *   in_[1] ──▶ Bit[1]  ──▶ out[1]
 *      ...
 *   in_[15] ─▶ Bit[15] ──▶ out[15]
 *
 *   load  ────▶ (broadcast a los 16 Bits)
 *   clock ────▶ (broadcast a los 16 Bits)
 *
 * ## Por qué 16 fijo
 *
 * Nand2Tetris define la arquitectura HACK con bus de datos de 16 bits.
 * Todo lo de arriba (RAM, CPU, PC) asume este ancho. Si más adelante
 * querés experimentar con otros anchos, refactorizamos a un Register
 * parametrizable. Por ahora, fijo y coherente con Mux16/And16/etc.
 *
 * ## Convención de bits
 *
 * Big-endian de array: `in_[0]` es el bit más significativo (MSB),
 * `in_[15]` es el menos significativo (LSB). Coincide con Add16 y
 * el resto de chips de 16 bits del proyecto.
 *
 * ## Convención de tiempo
 *
 * Hereda la convención del libro vía DFF: en `N+` (flanco) se
 * prepara la captura, en `N` (siguiente, clock=0) se observa el
 * resultado.
 *
 * Estado inicial: todos los bits en 0.
 */
export class Register {
  private bits: Bit[] = Array.from({ length: 16 }, () => new Bit());

  tick(in_: Bool16, load: Bool, clock: Bool): Bool16 {
    return this.bits.map((bit, i) =>
      bit.tick(in_[i], load, clock)
    ) as Bool16;
  }
}
