import { Bool, Bool3, Bool9, Bool12, Bool16 } from "../../types.ts";
import { DMux8Way } from "../basic/DMux8Way.ts";
import { Mux8Way16 } from "../basic/Mux8Way16.ts";
import { RAM512 } from "./RAM512.ts";

/**
 * RAM4K: memoria direccionable de 4096 palabras de 16 bits.
 *
 * Construida como 8 RAM512 (8 × 512 = 4096). Mismo patrón estructural
 * que RAM64/RAM512, pero las piezas son RAM512s.
 *
 * ## Partición del address de 12 bits
 *
 *   address[12] = [m0, m1, m2, l0..l8]
 *                  └─3 MSB─┘  └─9 LSB─┘
 *                  elige      address dentro
 *                  RAM512     de esa RAM512
 *
 * Estado inicial: las 8 RAM512 en 0 (todas las 4096 palabras en 0).
 */
export class RAM4K {
  private rams: RAM512[] = Array.from({ length: 8 }, () => new RAM512());

  tick(in_: Bool16, load: Bool, address: Bool12, clock: Bool): Bool16 {
    // Partir address[12]: 3 MSB seleccionan RAM512, 9 LSB van dentro.
    const ramSelect: Bool3 = [address[0], address[1], address[2]];
    const innerAddress: Bool9 = [
      address[3], address[4], address[5],
      address[6], address[7], address[8],
      address[9], address[10], address[11],
    ];

    const loads = DMux8Way(load, ramSelect);

    const outs = this.rams.map((ram, i) =>
      ram.tick(in_, loads[i], innerAddress, clock),
    ) as [Bool16, Bool16, Bool16, Bool16, Bool16, Bool16, Bool16, Bool16];

    return Mux8Way16(...outs, ramSelect);
  }
}
