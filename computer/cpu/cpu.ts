import { IO } from "../io.ts";
import { Memory } from "../memory.ts";
import { Instruction } from "../types.ts";

const instructions = await getInstructions();

export class CPU {
  records = Array(16).fill(undefined);
  halted = false;
  zero = false;
  jumped = true;
  
  constructor(
    public memory: Memory,
    public io: IO) {}

  get pc() {
    return this.records[this.records.length - 1] || 0;
  }

  set pc(value: number) {
    this.records[this.records.length - 1] = value;
  }

  execute([ _, op, operands ]: Instruction) {

    const fn = instructions[op];

    if (!fn) throw Error(`Instruction ${op} not allowed`);

    this.jumped = false;

    const params = operands
      .split(',')
      .map(param => param.trim())
      .filter(Boolean)

    fn(this, ...params);
    
    if (!this.jumped) {
      this.pc++;
    }
  }
}

async function getInstructions() {
  let instructions: Record<string, Function> = {};

  for await (const entry of Deno.readDir(import.meta.dirname + '/instructions')) {
    if (entry.isFile && entry.name.endsWith(".ts")) {
      const module: any = await import(`./instructions/${entry.name}`);
      instructions = { ...instructions, ...module }
    }
  }

  return instructions;
}