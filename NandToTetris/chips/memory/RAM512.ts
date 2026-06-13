import { Bool, Bool3, Bool6, Bool9, Bool16 } from "../../types.ts";
import { DMux8Way } from "../basic/DMux8Way.ts";
import { Mux8Way16 } from "../basic/Mux8Way16.ts";
import { RAM64 } from "./RAM64.ts";

/**
 * RAM512: memoria direccionable de 512 palabras de 16 bits.
 *
 * Construida como 8 RAM64 (8 × 64 = 512). Mismo patrón estructural
 * que RAM64, pero las piezas son RAM64s en vez de RAM8s.
 *
 * ## Partición del address de 9 bits
 *
 *   address[9] = [m0, m1, m2, l0, l1, l2, l3, l4, l5]
 *                 └── 3 MSB ──┘  └─────── 6 LSB ───────┘
 *                 elige RAM64    address dentro de esa RAM64
 *
 * Convención big-endian de array:
 *   - address[0..2]: 3 MSB → seleccionan cuál de las 8 RAM64.
 *   - address[3..8]: 6 LSB → se pasan como address interna.
 *
 * Estado inicial: las 8 RAM64 en 0 (todas las 512 palabras en 0).
 */
export class RAM512 {
  private rams: RAM64[] = Array.from({ length: 8 }, () => new RAM64());

  tick(in_: Bool16, load: Bool, address: Bool9, clock: Bool): Bool16 {
    // Partir address[9]: 3 MSB seleccionan RAM64, 6 LSB van dentro.
    const ramSelect: Bool3 = [address[0], address[1], address[2]];
    const innerAddress: Bool6 = [
      address[3], address[4], address[5],
      address[6], address[7], address[8],
    ];

    // Rutear load a la RAM64 seleccionada.
    const loads = DMux8Way(load, ramSelect);

    // Cada RAM64 hace su tick.
    const outs = this.rams.map((ram, i) =>
      ram.tick(in_, loads[i], innerAddress, clock),
    ) as [Bool16, Bool16, Bool16, Bool16, Bool16, Bool16, Bool16, Bool16];

    // Multiplexar las 8 salidas según ramSelect.
    return Mux8Way16(...outs, ramSelect);
  }
}
