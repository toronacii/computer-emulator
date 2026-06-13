# NandToTetris (chips desde Nand)

Este directorio contiene la parte de aprendizaje de hardware: construir chips complejos a partir de compuertas simples, comenzando por `Nand`.

## Objetivo

Replicar la progresion de Nand2Tetris en codigo TypeScript:

- Partir de compuertas basicas.
- Escalar a buses de 16 bits y multiplexores/demultiplexores de varias vias.
- Construir componentes aritmeticos (sumadores y ALU).
- Entrar a logica secuencial (`SRLatch`, `DFF`, `Bit`) con reloj.

## Estructura

```text
NandToTetris/
|-- types.ts                 # Tipos Bool, Bool16, etc.
`-- chips/
    |-- basic/               # Compuertas combinacionales
    |   |-- Nand.ts
    |   |-- Not.ts, And.ts, Or.ts, Xor.ts
    |   |-- Mux.ts, DMux.ts
    |   |-- versiones 16-bit y 4/8-way
    |   `-- tests/
    |-- arithmetic/          # Circuitos aritmeticos
    |   |-- HalfAdder.ts, FullAdder.ts
    |   |-- Add16.ts, Inc16.ts, ALU.ts
    |   `-- tests/
    |-- memory/              # Logica secuencial (en progreso)
    |   |-- DFF.ts, Bit.ts, Clock.ts
    |   `-- tests/
    `-- util.ts              # Parser/runner de casos de prueba
```

## Filosofia de implementacion

### 1) Combinacional

Un chip combinacional depende solo de sus entradas actuales.

- Sin memoria interna.
- Misma entrada => misma salida.
- Ejemplos: `And`, `Or`, `Mux`, `Add16`.

### 2) Secuencial

Un chip secuencial depende de entradas actuales **y** estado previo.

- Requiere memoria interna.
- Usa reloj para definir cuando capturar estado.
- Ejemplos: `SRLatch`, `DFF`, `Bit`, registros y RAM.

## Cadena de construccion

```mermaid
flowchart LR
    N[Nand] --> G[Compuertas basicas]
    G --> B[Versiones 16-bit y 4/8-way]
    B --> A[HalfAdder / FullAdder]
    A --> ALU[Add16 / Inc16 / ALU]
    G --> S[SRLatch]
    S --> D[DFF]
    D --> BIT[Bit]
    BIT --> REG[Register]
    REG --> RAM[RAM]
```

## Como se prueban los chips

La carpeta `chips/*/tests/cases/` contiene tablas de verdad/casos esperados inspirados en el libro.

El helper `chips/util.ts`:

- lee la tabla,
- parsea entradas/salidas,
- ejecuta la funcion del chip,
- compara salida real vs esperada.

Esto permite mantener pruebas declarativas y faciles de extender.

## Chips implementados

### Basicos (`chips/basic`)

- `Nand`, `Not`, `And`, `Or`, `Xor`
- `Mux`, `DMux`
- `Not16`, `And16`, `Or16`, `Mux16`
- `Or8Way`, `Mux4Way16`, `Mux8Way16`
- `DMux4Way`, `DMux8Way`

### Aritmeticos (`chips/arithmetic`)

- `HalfAdder`, `FullAdder`
- `Add16`, `Inc16`
- `ALU`

### Memoria (`chips/memory`)

- `SRLatch`, `DFF`, `Bit`, `Clock`
- Esta seccion esta en progreso para alinear comportamiento secuencial y tests.

## Diagrama: combinacional vs secuencial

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

## Diagrama conceptual de DFF

```mermaid
sequenceDiagram
    participant In as in
    participant Clk as clock
    participant D as DFF
    participant Out as out

    In->>D: valor actual
    Clk->>D: flanco activo
    D->>D: captura in en estado interno
    D-->>Out: expone estado almacenado
```

## Ejecucion de tests

Desde la raiz del repo:

```bash
deno test --allow-read --allow-env
```

O con task:

```bash
deno task test
```

## Notas pedagogicas

- La parte fuerte aqui es que los tests emulan el estilo del libro.
- El siguiente salto conceptual importante es modelar bien el estado y los ticks del reloj.
- Una vez estable `DFF` y `Bit`, el camino a registros y RAM se vuelve mucho mas natural.
