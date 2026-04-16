import { Bool } from '../../types.ts';
import { And } from "./And.ts";
import { Not } from "./Not.ts";

export function Or(a: Bool, b: Bool) {
  return Not(And(Not(a), Not(b)));
}

