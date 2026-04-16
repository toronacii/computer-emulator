import { CPU } from "../cpu.ts";
import { readValue, writeValue } from '../utils.ts';

export function IN(cpu: CPU, target: string) {
  const value = cpu.io.input();
  writeValue(cpu, target, value);
}

export function OUT(cpu: CPU, source: string) {
  const value = readValue(cpu, source);
  cpu.io.output(value);
}

export function PRINT(cpu: CPU, rawValue: string) {
  const value = rawValue.replace(/"/g, '').replace(/\\n/g, '\n')
  cpu.io.output(value);
}

export function PRINTLN(cpu: CPU, rawValue: string) {
  PRINT(cpu, rawValue + '\n');
}