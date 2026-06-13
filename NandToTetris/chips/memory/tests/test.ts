import { assertEquals } from "jsr:@std/assert/equals";
import { getCases } from "../../util.ts";
import { SRLatch } from "../SRLatch.ts";
import { Bool, Bool16, Bool3, Bool6, Bool9, Bool12, Bool14 } from "../../../types.ts";
import { DLatch } from "../DLatch.ts";
import { DFF } from "../DFF.ts";
import { Bit } from "../Bit.ts";
import { Register } from "../Register.ts";
import { RAM8 } from "../RAM8.ts";
import { RAM64 } from "../RAM64.ts";
import { RAM512 } from "../RAM512.ts";
import { RAM4K } from "../RAM4K.ts";
import { RAM16K } from "../RAM16K.ts";
import { PC } from "../PC.ts";

Deno.test("SRLatch test", () => {
  const latch = new SRLatch();
  evaluate((time: string, set: Bool, reset: Bool) => {
    return latch.tick(set, reset);
  }, "SRLatch");
});

Deno.test("DLatch test", () => {
  const dLatch = new DLatch();

  evaluate(
    (time: string, in_: Bool, enable: Bool) => {
      return dLatch.tick(in_, enable);
    },
    "DLatch",
    { in_: "in" },
  );
});

Deno.test("DFF test", () => {
  const dff = new DFF();

  evaluate(
    (time: string, in_: Bool) => {
      const clock = time.includes("+") ? 1 : 0;
      return dff.tick(in_, clock);
    },
    "DFF",
    { in_: "in" },
  );
});

Deno.test("Bit test", () => {
  const bit = new Bit();

  evaluate(
    (time: string, in_: Bool, load: Bool) => {
      const clock = time.includes("+") ? 1 : 0;
      return bit.tick(in_, load, clock);
    },
    "Bit",
    { in_: "in" },
  );
});

Deno.test("Register test", () => {
  const register = new Register();

  evaluate(
    (time: string, in_: Bool16, load: Bool) => {
      const clock = time.includes("+") ? 1 : 0;
      return register.tick(in_, load, clock);
    },
    "Register",
    { in_: "in" },
    parseRegister,
  );
});

Deno.test("RAM8 test", () => {
  const ram = new RAM8();

  evaluate(
    (time: string, in_: Bool16, load: Bool, address: Bool3) => {
      const clock = time.includes("+") ? 1 : 0;
      return ram.tick(in_, load, address, clock);
    },
    "RAM8",
    { in_: "in" },
    parseRAMN(3),
  );
});

Deno.test("RAM64 test", () => {
  const ram = new RAM64();

  evaluate(
    (time: string, in_: Bool16, load: Bool, address: Bool6) => {
      const clock = time.includes("+") ? 1 : 0;
      return ram.tick(in_, load, address, clock);
    },
    "RAM64",
    { in_: "in" },
    parseRAMN(6),
  );
});

Deno.test("RAM512 test", () => {
  const ram = new RAM512();

  evaluate(
    (time: string, in_: Bool16, load: Bool, address: Bool9) => {
      const clock = time.includes("+") ? 1 : 0;
      return ram.tick(in_, load, address, clock);
    },
    "RAM512",
    { in_: "in" },
    parseRAMN(9),
  );
});

Deno.test("RAM4K test", () => {
  const ram = new RAM4K();

  evaluate(
    (time: string, in_: Bool16, load: Bool, address: Bool12) => {
      const clock = time.includes("+") ? 1 : 0;
      return ram.tick(in_, load, address, clock);
    },
    "RAM4K",
    { in_: "in" },
    parseRAMN(12),
  );
});

Deno.test("RAM16K test", () => {
  const ram = new RAM16K();

  evaluate(
    (time: string, in_: Bool16, load: Bool, address: Bool14) => {
      const clock = time.includes("+") ? 1 : 0;
      return ram.tick(in_, load, address, clock);
    },
    "RAM16K",
    { in_: "in" },
    parseRAMN(14),
  );
});

Deno.test("PC test", () => {
  const pc = new PC();

  evaluate(
    (time: string, in_: Bool16, reset: Bool, load: Bool, inc: Bool) => {
      const clock = time.includes("+") ? 1 : 0;
      return pc.tick(in_, reset, load, inc, clock);
    },
    "PC",
    { in_: "in" },
    parseRegister,
  );
});

function evaluate(fn: Function, file: string, args?: any, customParse: Function = parse) {
  const cases = getCases(fn, "memory/tests/cases/" + file, args, customParse);
  cases.forEach(([value, expected], i) => {
    assertEquals(value, expected, `Failed on index: ${i}`);
  });
}

function parse(name: string, value: any, defaultParse: Function) {
  if (name === "time") {
    return value;
  }

  return defaultParse(name, value);
}

/**
 * Parser específico del Register: convierte decimales con signo
 * (complemento a 2 de 16 bits) a tuplas Bool16 big-endian.
 *
 * Columnas:
 *   - time: se mantiene como string para derivar el clock.
 *   - in / out: decimal con signo → Bool16. Ej: -32123 → [1,0,0,0,0,0,1,1,1,0,0,0,0,1,0,1].
 *   - load: 1 char → Bool. Reusa el default.
 */
function parseRegister(name: string, value: string, defaultParse: Function) {
  if (name === "time") {
    return value;
  }
  if (name === "in" || name === "out") {
    return decimalToBool16(parseInt(value, 10));
  }
  return defaultParse(name, value);
}

/**
 * Convierte un entero con signo (rango int16) a una tupla Bool16
 * en complemento a 2, big-endian de array (MSB en índice 0).
 */
function decimalToBool16(n: number): Bool16 {
  // Normalizamos a unsigned 16 bits: si n es negativo, sumamos 2^16.
  const unsigned = n < 0 ? n + 0x10000 : n;
  const bits: Bool[] = [];
  for (let i = 15; i >= 0; i--) {
    bits.push(((unsigned >> i) & 1) as Bool);
  }
  return bits as Bool16;
}

/**
 * Parser factory para chips RAM con address de N bits.
 * Reusa parseRegister para in/out (decimal con signo → Bool16) y
 * convierte address a BoolN big-endian.
 */
function parseRAMN(addressBits: number) {
  return (name: string, value: string, defaultParse: Function) => {
    if (name === "address") {
      return decimalToBoolN(parseInt(value, 10), addressBits);
    }
    return parseRegister(name, value, defaultParse);
  };
}

/**
 * Convierte un entero >=0 a una tupla Bool de N bits, big-endian
 * (MSB en índice 0). Ej: decimalToBoolN(5, 3) → [1, 0, 1].
 */
function decimalToBoolN(n: number, bits: number): Bool[] {
  const result: Bool[] = [];
  for (let i = bits - 1; i >= 0; i--) {
    result.push(((n >> i) & 1) as Bool);
  }
  return result;
}
