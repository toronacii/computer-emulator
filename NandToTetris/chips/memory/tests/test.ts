import { assertEquals } from "jsr:@std/assert/equals";
import { getCases } from "../../util.ts";
import { SRLatch } from "../SRLatch.ts";
import { Bool } from "../../../types.ts";
import { DLatch } from "../DLatch.ts";
import { DFF } from "../DFF.ts";
import { Bit } from "../Bit.ts";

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

function evaluate(fn: Function, file: string, args?: any) {
  const cases = getCases(fn, "memory/tests/cases/" + file, args, parse);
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
