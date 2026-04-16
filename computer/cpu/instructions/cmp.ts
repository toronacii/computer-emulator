import { CPU } from "../cpu.ts";
import { readValue } from "../utils.ts";

export function CMP(cpu: CPU, leftOperand: string, rightOperand: string) {
  const leftValue = +readValue(cpu, leftOperand);
  const rightValue = +readValue(cpu, rightOperand);

  cpu.zero = (leftValue === rightValue);
}