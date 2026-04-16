import { CPU } from "../cpu.ts";
import { MOV } from "./mov.ts";

export function STORE(cpu: CPU, source: string, target: string) {
  MOV(cpu, target, source)
}
