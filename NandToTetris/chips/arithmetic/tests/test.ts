import { assertEquals } from "jsr:@std/assert";
import { getCases } from "../../util.ts";
import { Add16, ALU, FullAdder, HalfAdder, Inc16 } from "../index.ts";

Deno.test("HalfAdder test", () => evaluate(HalfAdder, "HalfAdder"));

Deno.test("FullAdder test", () => evaluate(FullAdder, "FullAdder"));

Deno.test("Add16 test", () => evaluate(Add16, "Add16"));

Deno.test("Inc16 test", () => evaluate(Inc16, "Inc16", { a: 'in' }));

Deno.test("ALU test", () => evaluate(ALU, "ALU"));


function evaluate(fn: Function, file: string, args?: any) {
  const cases = getCases(fn, 'arithmetic/tests/cases/' + file, args);
  cases.forEach(([value, expected]) => {
    assertEquals(value, expected);
  });
}