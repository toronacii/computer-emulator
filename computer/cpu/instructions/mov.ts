import { CPU } from "../cpu.ts";
import { readValue, writeValue } from "../utils.ts";

export function MOV(cpu: CPU, target: string, source: string) {
  const value = readValue(cpu, source);
  writeValue(cpu, target, value);
}
