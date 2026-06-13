import { Bool } from "../../types.ts";
import { Not } from "../basic/Not.ts";
import { DLatch } from "./DLatch.ts";

/**
 * D Flip-Flop: memoria de 1 bit edge-triggered.
 *
 * Construido como **master-slave** con dos DLatch en cadena:
 *
 *   - master: enable = `clock` (transparente cuando clock=1)
 *   - slave:  enable = NOT(`clock`) (transparente cuando clock=0)
 *
 * Como master y slave nunca están abiertos al mismo tiempo, el dato
 * sólo cruza la cadena en el INSTANTE en que el clock baja de 1 a 0.
 *
 * ## Convención del libro Nand2Tetris
 *
 * Esta combinación de clocks (master con `clock`, slave con `NOT clock`)
 * implementa la convención canónica del simulador oficial:
 *
 *   - En `N+` (clock=1): el master CAPTURA `in` actual. El slave está
 *     opaco y `out` mantiene el valor del ciclo anterior.
 *   - En `N` (clock=0, N>0): el master se cierra con su captura. El
 *     slave abre y propaga `m → out`. Recién acá se observa el dato
 *     que se preparó en el flanco anterior.
 *
 * Esto coincide con la regla `out(t) = in(t-1)` del libro y con el
 * comportamiento de los archivos .cmp de Nand2Tetris donde:
 *
 *   - in en `N+` define lo que se va a capturar.
 *   - out en `(N+1)` muestra ese valor capturado.
 *
 * ## Por qué esta combinación de clocks (y no la inversa)
 *
 * Una implementación master-slave "intuitiva" sería: master con
 * `NOT clock`, slave con `clock`. En esa versión el out cambia EN el
 * flanco de subida (clock=0 → 1). Eso es físicamente válido pero NO
 * coincide con la convención del libro: el libro espera que el
 * "efecto del flanco" se vea recién en el siguiente ciclo de clock=0.
 *
 * Invertimos los enables (master con clock, slave con NOT clock) para
 * que el comportamiento observable coincida con la tabla del libro
 * sin tener que diferir el `out` artificialmente.
 *
 * Estado inicial: out=0.
 */
export class DFF {
  private master = new DLatch();
  private slave = new DLatch();

  tick(in_: Bool, clock: Bool): Bool {
    const [m] = this.master.tick(in_, clock);
    const [out] = this.slave.tick(m, Not(clock));
    return out;
  }
}
