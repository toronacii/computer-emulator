import { CPU } from "../cpu.ts";

export function HALT(cpu: CPU) {
  cpu.halted = true;
}