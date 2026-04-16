import { assertEquals } from "jsr:@std/assert";
import {
  And,
  And16,
  DMux,
  DMux4Way,
  DMux8Way,
  Mux,
  Mux16,
  Mux4Way16,
  Mux8Way16,
  Nand,
  Not,
  Not16,
  Or,
  Or16,
  Or8Way,
  Xor,
} from "../index.ts";

import { getCases } from "../../util.ts";

Deno.test("Nand test", () => evaluate(Nand, "Nand"));

Deno.test("Not test", () => evaluate(Not, "Not", { a: "in" }));

Deno.test("And test", () => evaluate(And, "And"));

Deno.test("Or test", () => evaluate(Or, "Or"));

Deno.test("Xor test", () => evaluate(Xor, "Xor"));

Deno.test("Mux test", () => evaluate(Mux, "Mux", { s: "sel" }));

Deno.test("DMux test", () => evaluate(DMux, "DMux", { a: "in", s: "sel" }));

Deno.test("Not16 test", () => evaluate(Not16, "Not16", { a: "in" }));

Deno.test("And16 test", () => evaluate(And16, "And16"));

Deno.test("Or16 test", () => evaluate(Or16, "Or16"));

Deno.test("Mux16 test", () => evaluate(Mux16, "Mux16", { s: "sel" }));

Deno.test("Or8Way test", () => evaluate(Or8Way, "Or8Way", { a: "in" }));

Deno.test("Mux4Way16 test", () =>
  evaluate(Mux4Way16, "Mux4Way16", { s: "sel" })
);

Deno.test("Mux8Way16 test", () =>
  evaluate(Mux8Way16, "Mux8Way16", { s: "sel" })
);

Deno.test("DMux4Way test", () =>
  evaluate(DMux4Way, "DMux4Way", { a: "in", s: "sel" })
);

Deno.test("DMux8Way test", () =>
  evaluate(DMux8Way, "DMux8Way", { a: "in", s: "sel" })
);

function evaluate(fn: Function, file: string, args?: any) {
  const cases = getCases(fn, 'basic/tests/cases/' + file, args);
  cases.forEach(([value, expected]) => {
    assertEquals(value, expected);
  });
}
