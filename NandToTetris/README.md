# NandToTetris (chips desde Nand)

Implementación en TypeScript del hardware del libro [Nand2Tetris](https://www.nand2tetris.org/),
construyendo la arquitectura HACK pieza por pieza, desde la compuerta `Nand` hasta la memoria
direccionable de 16K palabras.

## Objetivo

Replicar la progresión del libro en código TypeScript:

- Partir de la compuerta `Nand` como única primitiva combinacional.
- Escalar a buses de 16 bits y multiplexores/demultiplexores de varias vías.
- Construir componentes aritméticos (sumadores y ALU completa).
- Construir la capa secuencial completa: `SRLatch` → `DLatch` → `DFF` → `Bit` → `Register` → `RAM` → `PC`.
- Próximo paso: ensamblar la arquitectura HACK (CPU + Memory + Computer) sobre estas piezas.

## Estructura

```text
NandToTetris/
├── README.md
├── nand2tetris_BOOK.pdf       # libro de referencia
├── types.ts                   # Bool, Bool2, Bool3, ..., Bool16
└── chips/
    ├── util.ts                # parser/runner de casos de prueba
    ├── basic/                 # compuertas combinacionales
    │   ├── Nand.ts            # única primitiva
    │   ├── Not.ts, And.ts, Or.ts, Xor.ts
    │   ├── Mux.ts, DMux.ts
    │   ├── Not16.ts, And16.ts, Or16.ts, Mux16.ts
    │   ├── Or8Way.ts
    │   ├── Mux4Way16.ts, Mux8Way16.ts
    │   ├── DMux4Way.ts, DMux8Way.ts
    │   └── tests/
    ├── arithmetic/            # circuitos aritméticos
    │   ├── HalfAdder.ts, FullAdder.ts
    │   ├── Add16.ts, Inc16.ts
    │   ├── ALU.ts             # ALU HACK completa (zx, nx, zy, ny, f, no)
    │   └── tests/
    └── memory/                # lógica secuencial
        ├── SRLatch.ts         # primitiva álgebra booleana cerrada
        ├── DLatch.ts          # SRLatch + And/Not
        ├── DFF.ts             # master-slave (convención del libro)
        ├── Bit.ts             # DFF + Mux con realimentación
        ├── Register.ts        # 16 Bits en paralelo
        ├── RAM8.ts            # 8 Registers (factor 8)
        ├── RAM64.ts           # 8 RAM8
        ├── RAM512.ts          # 8 RAM64
        ├── RAM4K.ts           # 8 RAM512
        ├── RAM16K.ts          # 4 RAM4K (factor 4, techo HACK)
        ├── PC.ts              # Register + 3 Mux16 + Inc16
        └── tests/
```

## Filosofía de implementación

### 1) Combinacional

Un chip combinacional depende sólo de sus entradas actuales.

- Sin memoria interna.
- Misma entrada → misma salida.
- Ejemplos: `And`, `Or`, `Mux`, `Add16`, `ALU`.

### 2) Secuencial

Un chip secuencial depende de entradas actuales **y** estado previo.

- Requiere memoria interna.
- Usa reloj para definir cuándo capturar estado.
- Ejemplos: `SRLatch`, `DFF`, `Bit`, `Register`, `RAM`, `PC`.

## Cadena de construcción

```mermaid
flowchart LR
    N[Nand] --> G[Compuertas básicas]
    G --> B[Versiones 16-bit y 4/8-way]
    B --> A[HalfAdder / FullAdder]
    A --> ALU[Add16 / Inc16 / ALU]
    G --> S[SRLatch]
    S --> D[DLatch]
    D --> F[DFF]
    F --> BIT[Bit]
    BIT --> REG[Register]
    REG --> R8[RAM8]
    R8 --> R64[RAM64]
    R64 --> R512[RAM512]
    R512 --> R4K[RAM4K]
    R4K --> R16K[RAM16K]
    REG --> PC[PC]
```

## Cómo se prueban los chips

La carpeta `chips/*/tests/cases/` contiene tablas inspiradas en los `.cmp` del libro.

El helper `chips/util.ts`:

- lee la tabla,
- parsea entradas/salidas (con parsers custom para `Bool16`, decimales con signo, etc.),
- ejecuta la función del chip,
- compara salida real vs esperada.

Esto permite mantener pruebas declarativas y fáciles de extender. Los tests secuenciales
derivan el `clock` del header `time` (`N+` = clock=1, `N` = clock=0) para respetar la
convención del simulador oficial.

## Chips implementados

### Básicos (`chips/basic`)

- `Nand`, `Not`, `And`, `Or`, `Xor`
- `Mux`, `DMux`
- `Not16`, `And16`, `Or16`, `Mux16`
- `Or8Way`, `Mux4Way16`, `Mux8Way16`
- `DMux4Way`, `DMux8Way`

### Aritméticos (`chips/arithmetic`)

- `HalfAdder`, `FullAdder`
- `Add16`, `Inc16`
- `ALU` (con flags `zx`, `nx`, `zy`, `ny`, `f`, `no` y salidas `out`, `zr`, `ng`)

### Memoria (`chips/memory`) — completa

| Chip       | Construido sobre                         | Notas |
| ---------- | ---------------------------------------- | ----- |
| `SRLatch`  | álgebra booleana cerrada (primitiva)     | `q = set ∨ (q ∧ ¬reset)` |
| `DLatch`   | `SRLatch` + `And` + `Not`                | level-triggered |
| `DFF`      | 2 `DLatch` master-slave                  | clocks invertidos, convención del libro |
| `Bit`      | `DFF` + `Mux` con realimentación         | memoria de 1 bit con `load` |
| `Register` | 16 `Bit` en paralelo                     | big-endian de array (MSB en índice 0) |
| `RAM8`     | 8 `Register` + `DMux8Way` + `Mux8Way16`  | primer chip direccionable |
| `RAM64`    | 8 `RAM8`                                 | partición address: 3 MSB selector |
| `RAM512`   | 8 `RAM64`                                | partición address: 3 MSB selector |
| `RAM4K`    | 8 `RAM512`                               | partición address: 3 MSB selector |
| `RAM16K`   | **4** `RAM4K` (factor 4)                 | techo HACK; usa `DMux4Way`/`Mux4Way16` |
| `PC`       | `Register` + 3 `Mux16` + `Inc16`         | prioridad reset > load > inc > hold |

## Decisiones clave de la capa de memoria

### SRLatch como primitiva, no desde NAND

El SR-Latch típico se construye con dos NAND realimentadas, pero esa versión depende de
iteraciones físicas (settling). Acá lo modelamos directo desde su tabla de verdad:

```ts
q = (set || (q && !reset)) ? 1 : 0
```

Una sola línea, sin helpers de `settle`. Coherente con que Nand2Tetris trata al DFF como
primitiva: si el libro se permite esa abstracción, nosotros también nos la permitimos
una capa más abajo.

### DFF master-slave con clocks invertidos

La implementación "intuitiva" sería: master con `NOT clock`, slave con `clock`. Eso es
físicamente válido pero hace que `out` cambie EN el flanco de subida, lo cual no coincide
con la convención del libro.

Acá usamos: master con `clock` directo, slave con `NOT clock`. Con eso, el efecto del
flanco se observa recién en el siguiente `clock=0`, igual que en los `.cmp` del simulador
oficial (`out(t) = in(t-1)`).

### PC: prioridad emergente de cadena de Mux

El PC no usa lógica explícita "si reset, elegir X; si load, elegir Y; ...". Usa una cadena
de 3 `Mux16` donde el último gana. Como el orden es `inc → load → reset`, la prioridad
emerge naturalmente: reset > load > inc > hold. El `Register` interno siempre tiene
`load=1` porque la decisión de "no actualizar" se logra recirculando `out` en el primer Mux.

### Big-endian de array

Todos los buses de 16 bits usan `bus[0]` como MSB y `bus[15]` como LSB. Coherente con
`Add16`, `Mux16`, `Inc16` y la convención del libro. Los parsers de tests convierten
decimales con signo (complemento a 2) a tuplas `Bool16` respetando este orden.

## Diagramas conceptuales

### Combinacional vs secuencial

```mermaid
flowchart TD
    subgraph C[Combinacional]
      In1[Entradas] --> Logic1[Compuertas]
      Logic1 --> Out1[Salidas]
    end

    subgraph S[Secuencial]
      In2[Entradas] --> Logic2[Compuertas + estado]
      Clock[Reloj] --> Logic2
      Logic2 --> Out2[Salidas]
      Logic2 --> State[Estado interno]
      State --> Logic2
    end
```

### DFF master-slave

```mermaid
sequenceDiagram
    participant In as in
    participant Clk as clock
    participant M as master (DLatch, en=clock)
    participant S as slave (DLatch, en=¬clock)
    participant Out as out

    Note over Clk: N+ (clock=1)
    In->>M: in actual
    M->>M: captura in (transparente)
    Note over S: opaco — out mantiene valor del ciclo anterior

    Note over Clk: N (clock=0)
    Note over M: opaco — congela captura
    M->>S: m
    S->>Out: propaga el valor capturado
```

### PC: cadena de Mux

```text
out (recirc) ─┐
              ├─▶ Mux16 ─▶ Mux16 ─▶ Mux16 ─▶ in ─▶│Register│─▶ out
Inc16(out) ───┘    ▲        ▲        ▲           │load=1  │
                  inc      load    reset         │siempre │
                                                 └────────┘
```

## Ejecución de tests

Desde la raíz del repo:

```bash
deno test --allow-read --allow-env
```

O con task (modo watch):

```bash
deno task test
```

## Estado actual

- Capítulos 1-3 del libro: **completos**.
  - Cap 1 (lógica booleana): básicos OK.
  - Cap 2 (aritmética): HalfAdder, FullAdder, Add16, Inc16, ALU OK.
  - Cap 3 (memoria secuencial): cadena completa hasta RAM16K + PC OK, todos los tests pasan.
- Capítulo 4 (Machine Language / Hack assembly): **siguiente**. No agrega chips; introduce
  el lenguaje que la CPU del capítulo 5 va a ejecutar.
- Capítulo 5 (Computer Architecture): **pendiente**. Acá se ensambla CPU + Memory + Computer
  usando lo que ya está construido.

## Notas pedagógicas

- Los tests están diseñados para emular el estilo de los `.cmp` del libro y validar contra
  las mismas tablas canónicas (319 filas para cada RAM, 214 para Bit, 74 para Register, etc.).
- El salto conceptual más fuerte ya está hecho: modelar bien el estado y los ticks del reloj
  con la convención master-slave del libro.
- Una vez estable toda la capa de memoria, el camino a la CPU (cap 5) se vuelve mucho más
  natural: es básicamente ALU + PC + 2 Registers (A y D) + lógica de control para decodificar
  la instrucción HACK.
