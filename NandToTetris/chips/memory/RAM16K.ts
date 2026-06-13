import { Bool, Bool2, Bool12, Bool14, Bool16 } from "../../types.ts";
import { DMux4Way } from "../basic/DMux4Way.ts";
import { Mux4Way16 } from "../basic/Mux4Way16.ts";
import { RAM4K } from "./RAM4K.ts";

/**
 * RAM16K: memoria direccionable de 16384 palabras de 16 bits.
 *
 * Construida como 4 RAM4K (4 × 4096 = 16384). **A diferencia de RAM8,
 * RAM64, RAM512 y RAM4K que usan factor 8**, esta RAM usa factor 4.
 *
 * ## Por qué factor 4 (y no 8)
 *
 * Si fuera factor 8 tendríamos 8 × 4K = 32K palabras, demasiado para
 * la arquitectura HACK del libro. La RAM principal de HACK es 16K
 * (más 8K mapeados a screen y keyboard), entonces RAM16K es el techo.
 *
 * ## Partición del address de 14 bits
 *
 *   address[14] = [m0, m1, l0..l11]
 *                  └─2 MSB─┘  └─12 LSB─┘
 *                  elige      address dentro
 *                  RAM4K      de esa RAM4K (0..4095)
 *
 * ## Diferencias respecto a las RAMs anteriores
 *
 *   - DMux4Way en vez de DMux8Way (4 salidas en vez de 8).
 *   - Mux4Way16 en vez de Mux8Way16 (4 entradas en vez de 8).
 *   - ramSelect es Bool2 (no Bool3).
 *   - 4 RAM4K en vez de 8 piezas.
 *
 * El resto del patrón se mantiene idéntico: in/clock broadcast,
 * load ruteado por DMux, out multiplexado por Mux.
 *
 * Estado inicial: las 4 RAM4K en 0 (todas las 16384 palabras en 0).
 */
export class RAM16K {
  private rams: RAM4K[] = Array.from({ length: 4 }, () => new RAM4K());

  tick(in_: Bool16, load: Bool, address: Bool14, clock: Bool): Bool16 {
    // Partir address[14]: 2 MSB seleccionan RAM4K, 12 LSB van dentro.
    const ramSelect: Bool2 = [address[0], address[1]];
    const innerAddress: Bool12 = [
      address[2], address[3], address[4],
      address[5], address[6], address[7],
      address[8], address[9], address[10],
      address[11], address[12], address[13],
    ];

    // Rutear load a la RAM4K seleccionada.
    const loads = DMux4Way(load, ramSelect);

    // Cada RAM4K hace su tick.
    const outs = this.rams.map((ram, i) =>
      ram.tick(in_, loads[i], innerAddress, clock),
    ) as [Bool16, Bool16, Bool16, Bool16];

    // Multiplexar las 4 salidas según ramSelect.
    return Mux4Way16(...outs, ramSelect);
  }
}
