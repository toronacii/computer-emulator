import { assertEquals } from "jsr:@std/assert/equals";
import { getCases } from "../../util.ts";
import { SRLatch } from "../SRLatch.ts";
import { Bool } from "../../../types.ts";

Deno.test('SRLatch test', () => {
  const latch = new SRLatch();
  evaluate((time: string, set: Bool, reset: Bool) => {
    return latch.tick(set, reset);
  }, 'SRLatch');
})

function evaluate(fn: Function, file: string, args?: any) {
  const cases = getCases(fn, 'memory/tests/cases/' + file, args, parse);
  cases.forEach(([value, expected], i) => {
    assertEquals(value, expected, `Failed on index: ${i}`);
  });
}

function parse(name: string, value: any, defaultParse: Function) {
  if (name === 'time') {
    return value;
  }

  return defaultParse(name, value);
}
