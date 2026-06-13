# Computer Emulator (Proyecto educativo)

Este repositorio documenta un recorrido de aprendizaje en dos niveles:

1. **Nivel sistema**: una mini computadora con CPU, memoria, IO y un mini ensamblador.
2. **Nivel hardware**: construccion de chips desde `Nand` siguiendo la metodologia de Nand2Tetris.

La idea central es entender una computadora de arriba hacia abajo y de abajo hacia arriba.

## Objetivo de aprendizaje

- Comprender el ciclo de ejecucion de una CPU (`fetch -> decode -> execute`).
- Entender registros, memoria, saltos y flujo de control.
- Practicar como una ISA (instruction set architecture) se traduce en comportamiento real.
- Bajar al nivel de compuertas para ver como emerge el hardware desde `Nand`.

## Estructura del proyecto

```text
.
|-- index.ts                  # Punto de entrada del emulador
|-- computer/                 # Mini computadora (alto nivel)
|   |-- os.ts                 # Carga/transforma programa ASM y lo ejecuta
|   |-- memory.ts             # RAM simple
|   |-- io.ts                 # Entrada/salida por consola
|   `-- cpu/
|       |-- cpu.ts            # Estado de CPU y loop de ejecucion de instrucciones
|       |-- utils.ts          # Lectura/escritura de operandos y busqueda de labels
|       `-- instructions/     # Implementacion de la ISA
|-- programs/                 # Programas ASM de ejemplo
`-- NandToTetris/             # Chips desde Nand + tests estilo libro
```

## Como funciona el emulador (nivel sistema)

### 1) Carga del programa

- `index.ts` lee la variable de entorno `PROGRAM`.
- El archivo ASM se carga como texto.
- Se crea `OS`, se hace `loadProgram(...)` y luego `run(...)`.

### 2) Transformacion del ASM

`OS.transform(...)` convierte lineas de texto en tuplas:

```ts
type Instruction = [label, operation, args]
```

- Quita comentarios (`; ...`).
- Interpreta labels (`LOOP:`).
- Parsea operacion y operandos (`ADD R2, R0, R1`).

### 3) Memoria de programa

- `OS.loadProgram(...)` guarda instrucciones en `Memory`.
- La memoria es un arreglo fijo (`size = 64`).

### 4) Ejecucion de CPU

- `CPU` mantiene registros (`records`) y banderas (`zero`, `halted`, `jumped`).
- El `pc` (program counter) vive en el ultimo registro.
- En cada paso:
  - se trae una instruccion desde memoria,
  - se busca el handler por opcode,
  - se ejecuta,
  - si no hubo salto, `pc++`.

## ISA implementada

Instrucciones disponibles en `computer/cpu/instructions/`:

- **Movimiento/memoria**: `MOV`, `LOAD`, `STORE`
- **ALU**: `ADD`, `SUB`, `MUL`, `DIV`, `AND`, `OR`, `XOR`, `NOT`
- **Comparacion y control**: `CMP`, `JMP`, `JZ`, `JNZ`
- **IO**: `IN`, `OUT`, `PRINT`, `PRINTLN`
- **Control**: `HALT`

## Diagramas

### Flujo general del programa

```mermaid
flowchart TD
    A[index.ts] --> B[Lee PROGRAM]
    B --> C[OS.loadProgram asm]
    C --> D[OS.transform]
    D --> E[Memory.write instrucciones]
    E --> F[OS.run]
    F --> G[CPU fetch desde Memory]
    G --> H[Decode opcode]
    H --> I[Execute handler]
    I --> J{HALT o fin?}
    J -- No --> G
    J -- Si --> K[Fin]
```

### Interaccion CPU / Memoria / IO

```mermaid
flowchart LR
    P[Programa ASM] --> OS[OS]
    OS --> MEM[Memory]
    MEM --> CPU[CPU]
    CPU --> MEM
    CPU --> IO[IO consola]
    IO --> CPU
```

## Programas de ejemplo

- `programs/01.asm`: operaciones basicas y almacenamiento en memoria.
- `programs/02.asm`: incluye comparaciones, saltos y logica booleana.
- `programs/03.asm`: entrada por consola y salida de resultados.
- `programs/04.asm`: menu interactivo de calculadora.

## Uso rapido

1. Crear `.env` en la raiz:

```env
PROGRAM=./programs/01.asm
```

2. Ejecutar:

```bash
deno task start
```

3. Ejecutar tests:

```bash
deno task test
```

## Estado actual del aprendizaje

- La parte de emulador/ASM ya permite experimentar el flujo completo de ejecucion.
- La parte `NandToTetris` ya incluye chips combinacionales y aritmeticos con tests.
- El punto activo de trabajo es la logica secuencial (`SRLatch`, `DFF`, `Bit`) y el manejo del reloj.

---

Si quieres profundizar en la capa de chips, revisa `NandToTetris/README.md`.
