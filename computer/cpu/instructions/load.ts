import { CPU } from "../cpu.ts";
import { readValue, writeValue } from "../utils.ts";

export function LOAD(cpu: CPU, target: string, source: string) {
  const value = readValue(cpu, source);
  writeValue(cpu, target, value);
}
