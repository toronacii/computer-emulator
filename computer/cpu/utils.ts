import { CPU } from './cpu.ts';

export function readValue(cpu: CPU, key: string) {

  if (key.startsWith('#')) {
    return +key.slice(1); // CONSTANT
  }

  if (key.startsWith('R')) {
    const index = +key.slice(1);
    return cpu.records[index] // RECORD
  }

  if (key.startsWith('MEM')) {
    const index = +key.slice(3);
    return cpu.memory.read(index); // MEMORY
  }

  throw new Error('Error getting value');
}

export function writeValue(cpu: CPU, target: string, value: any) {
  if (target.startsWith("R")) {
    const index = +target.slice(1);
    cpu.records[index] = value; // RECORD
    return;
  }

  if (target.startsWith("MEM")) {
    const index = +target.slice(3);
    return cpu.memory.write(index, value) // MEMORY;
  }

  throw new Error("Error writing value");
}

export function getPCLabel(cpu: CPU, label: string) {
  for (let i = cpu.memory.size - 1; i >= 0 ; i--) {
    const instruction = cpu.memory.read(i);

    if (!instruction) break;

    if (instruction[0] === label) {
      return cpu.memory.size - i - 1;
    }
  }

  throw new Error(`Error searching for label: ${label}`)
}