import { assertEquals } from "jsr:@std/assert/equals";
import { getCases } from "../../util.ts";
import { SRLatch } from "../DFF.ts";

// Deno.test("Bit test", () => {

//   const bit = new Bit();

//   evaluate((clockStr: string, a: Bool, load: Bool) => {
//     const clock = clockStr.toString().includes('+') ? 1 : 0;
//     const value = bit.tick(a, load, clock);

//     console.log([ clockStr.toString().padEnd(2, ' '), a, load, value ])

//     return value;
//   }, 'Bit', { clockStr: 'time', a: 'in' })
// });

// Deno.test('DFF test', () => {
//   const dff = new DFF();

//   evaluate((clockStr: string, a: Bool) => {
//     const clock = clockStr.toString().includes('+') ? 1 : 0;
//     const value = dff.tick(a, clock);

//     console.log([ clockStr.toString().padEnd(2, ' '), a, value ])

//     return value;
//   }, 'DFF', { clockStr: 'time', a: 'in' })
// })

Deno.test('SRLatch test', () => {

  evaluate(SRLatch, 'SRLatch');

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
