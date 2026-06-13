import { Bool, Bool3, Bool16 } from "../../types.ts";
import { DMux8Way } from "../basic/DMux8Way.ts";
import { Mux8Way16 } from "../basic/Mux8Way16.ts";
import { Register } from "./Register.ts";

/**
 * RAM8: memoria direccionable de 8 palabras de 16 bits cada una.
 *
 * Es el primer chip de memoria con DIRECCIÓN. La novedad respecto al
 * Register es que ahora podemos elegir CUÁL de los 8 registros usar
 * en cada tick.
 *
 * ## Diagrama
 *
 *   in[16] ─────────────────► (a TODOS los Register)
 *
 *   load ──▶ DMux8Way ──┬─▶ load[0] ─▶ Register[0]
 *                       ├─▶ load[1] ─▶ Register[1]
 *                       │      ...
 *                       └─▶ load[7] ─▶ Register[7]
 *           (selector address[3])
 *
 *   reg[0..7].out ──▶ Mux8Way16 ──▶ out[16]
 *                          ▲
 *                          │
 *                     address[3]
 *
 *   clock ─────────────────▶ (broadcast a los 8 Registers)
 *
 * ## Cómo selecciona
 *
 * - **DMux8Way** rutea el `load` al registro seleccionado por `address`.
 *   Si load=0, ninguno captura. Si load=1, sólo el seleccionado captura.
 * - **Mux8Way16** elige cuál `out` de registro exponer como `out` del chip.
 *
 * ## Lo elegante
 *
 * El bus `in` se conecta a TODOS los registros, no se rutea. Lo que se
 * rutea es la señal de control `load`. Esto es estándar en hardware:
 * los datos viajan por buses compartidos, las señales de control
 * deciden quién escucha.
 *
 * Convención de tiempo: hereda del Register/DFF (estilo libro).
 * Convención de bits: address big-endian de array (address[0] = MSB).
 *
 * Estado inicial: los 8 registros en 0.
 */
export class RAM8 {
  private registers: Register[] = Array.from(
    { length: 8 },
    () => new Register(),
  );

  tick(in_: Bool16, load: Bool, address: Bool3, clock: Bool): Bool16 {
    // Distribuimos el load al registro seleccionado.
    const loads = DMux8Way(load, address);

    // Cada registro hace su tick con su propio load (sólo uno será 1
    // si load=1, todos serán 0 si load=0).
    const outs = this.registers.map((reg, i) =>
      reg.tick(in_, loads[i], clock),
    ) as [Bool16, Bool16, Bool16, Bool16, Bool16, Bool16, Bool16, Bool16];

    // Multiplexamos las 8 salidas según address.
    return Mux8Way16(...outs, address);
  }
}
