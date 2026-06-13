import { Bool, Bool3, Bool6, Bool16 } from "../../types.ts";
import { DMux8Way } from "../basic/DMux8Way.ts";
import { Mux8Way16 } from "../basic/Mux8Way16.ts";
import { RAM8 } from "./RAM8.ts";

/**
 * RAM64: memoria direccionable de 64 palabras de 16 bits.
 *
 * Construida como 8 RAM8 (8 × 8 = 64). Es el mismo patrón estructural
 * que RAM8 (8 piezas + DMux8Way + Mux8Way16), pero las piezas son
 * RAM8s en vez de Registers.
 *
 * ## Cómo se parte la dirección de 6 bits
 *
 *   address[6] = [m0, m1, m2, l0, l1, l2]
 *                 └──── 3 MSB ────┘  └──── 3 LSB ────┘
 *                 elige cuál RAM8     address dentro
 *                                     de esa RAM8
 *
 * Convención big-endian de array:
 *   - address[0..2]: 3 MSB → seleccionan cuál de las 8 RAM8.
 *   - address[3..5]: 3 LSB → se pasan como address interna a todas
 *     las RAM8.
 *
 * ## Diagrama
 *
 *   in[16] ──────────────────────────► (broadcast a todas las RAM8)
 *
 *   load ──▶ DMux8Way ──┬─▶ load[0] ─▶ RAM8[0]
 *                       ├─▶ load[1] ─▶ RAM8[1]
 *                       │       ...
 *                       └─▶ load[7] ─▶ RAM8[7]
 *           (selector: address[0..2])
 *
 *   address[3..5] ──────► (broadcast a todas las RAM8 como su address interna)
 *
 *   ram8[0..7].out ──▶ Mux8Way16 ──▶ out[16]
 *                          ▲
 *                          │
 *                     address[0..2]
 *
 *   clock ──────────────────────► (broadcast a todas las RAM8)
 *
 * ## Composición jerárquica
 *
 * Esta misma estructura se repite hacia arriba: RAM512 = 8 RAM64,
 * RAM4K = 8 RAM512, etc. Sólo cambia el ancho de address y cómo se
 * particiona, no el patrón.
 *
 * Estado inicial: las 8 RAM8 en 0 (todas las 64 palabras en 0).
 */
export class RAM64 {
  private rams: RAM8[] = Array.from({ length: 8 }, () => new RAM8());

  tick(in_: Bool16, load: Bool, address: Bool6, clock: Bool): Bool16 {
    // Partir address[6]: los 3 MSB seleccionan RAM8, los 3 LSB van dentro.
    const ramSelect: Bool3 = [address[0], address[1], address[2]];
    const innerAddress: Bool3 = [address[3], address[4], address[5]];

    // Rutear load a la RAM8 seleccionada.
    const loads = DMux8Way(load, ramSelect);

    // Cada RAM8 hace su tick: in compartido, su load propio, mismo
    // innerAddress, mismo clock.
    const outs = this.rams.map((ram, i) =>
      ram.tick(in_, loads[i], innerAddress, clock),
    ) as [Bool16, Bool16, Bool16, Bool16, Bool16, Bool16, Bool16, Bool16];

    // Multiplexar las 8 salidas según ramSelect.
    return Mux8Way16(...outs, ramSelect);
  }
}
