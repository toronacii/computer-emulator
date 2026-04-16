import { CPU } from "../cpu.ts";
import { getPCLabel } from '../utils.ts';

export function JMP(cpu: CPU, label: string) {
  cpu.pc = getPCLabel(cpu, label);
  cpu.jumped = true;
}

export function JZ(cpu: CPU, label: string) {
  if (cpu.zero) {
    JMP(cpu, label)
  }
}

export function JNZ(cpu: CPU, label: string) {
  if (!cpu.zero) {
    JMP(cpu, label)
  }
}