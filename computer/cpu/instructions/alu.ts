import { CPU } from "../cpu.ts";
import { readValue, writeValue } from "../utils.ts";

export function ADD(cpu: CPU, target: string, leftOperand: string, rightOperand: string) {
  const leftValue = +readValue(cpu, leftOperand);
  const rightValue = +readValue(cpu, rightOperand);
  const value = leftValue + rightValue;

  writeValue(cpu, target, value);
}

export function SUB(cpu: CPU, target: string, leftOperand: string, rightOperand: string) {
  const leftValue = +readValue(cpu, leftOperand);
  const rightValue = +readValue(cpu, rightOperand);
  const value = leftValue - rightValue;

  writeValue(cpu, target, value);
}

export function MUL(cpu: CPU, target: string, leftOperand: string, rightOperand: string) {
  const leftValue = +readValue(cpu, leftOperand);
  const rightValue = +readValue(cpu, rightOperand);
  const value = leftValue * rightValue;

  writeValue(cpu, target, value);
}

export function DIV(cpu: CPU, target: string, leftOperand: string, rightOperand: string) {
  const leftValue = +readValue(cpu, leftOperand);
  const rightValue = +readValue(cpu, rightOperand);
  const value = leftValue / rightValue;

  writeValue(cpu, target, value);
}

export function AND(cpu: CPU, target: string, leftOperand: string, rightOperand: string) {
  const leftValue = +readValue(cpu, leftOperand);
  const rightValue = +readValue(cpu, rightOperand);
  const value = leftValue && rightValue;
  
  writeValue(cpu, target, value);
}

export function OR(cpu: CPU, target: string, leftOperand: string, rightOperand: string) {
  const leftValue = +readValue(cpu, leftOperand);
  const rightValue = +readValue(cpu, rightOperand);
  const value = leftValue || rightValue;
  
  writeValue(cpu, target, value);
}

export function XOR(cpu: CPU, target: string, leftOperand: string, rightOperand: string) {
  const leftValue = +readValue(cpu, leftOperand);
  const rightValue = +readValue(cpu, rightOperand);
  const value = leftValue ^ rightValue;
  
  writeValue(cpu, target, value);
}

export function NOT(cpu: CPU, target: string, operand: string) {
  const operandValue = +readValue(cpu, operand);
  const value = !operandValue;
  
  writeValue(cpu, target, value);
}