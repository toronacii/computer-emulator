import { Bool, Bool16, Bool8 } from "../../types.ts";
import { Mux16, Not16, Or8Way, Or, Not, And16 } from '../basic/index.ts';
import { Add16 } from "./Add16.ts";

export function ALU(
  x: Bool16,
  y: Bool16,
  zx: Bool,
  nx: Bool,
  zy: Bool,
  ny: Bool,
  f: Bool,
  no: Bool
): [Bool16, Bool, Bool] {

  const zero = Array(16).fill(0) as Bool16;

  const zeroX = Mux16(x, zero, zx);
  const notX = Not16(zeroX);
  const inputX = Mux16(zeroX, notX, nx);

  const zeroY = Mux16(y, zero, zy);
  const notY = Not16(zeroY);
  const inputY = Mux16(zeroY, notY, ny);

  const andXY = And16(inputX, inputY);
  const addXY = Add16(inputX, inputY);
  const fAB = Mux16(andXY, addXY, f);

  const notFAB = Not16(fAB);
  const out = Mux16(fAB, notFAB, no);

  const pzr1 = out.slice(8) as Bool8
  const pzr2 = out.slice(0, 7) as Bool8

  const zr1 = Or8Way(pzr1);
  const zr2 = Or8Way(pzr2);

  const notzr = Or(zr1, zr2)
  const zr = Not(notzr)

  return [out, zr, out[0]];
}
