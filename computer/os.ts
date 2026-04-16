import { Memory } from "./memory.ts";
import { CPU } from "./cpu/cpu.ts";
import { Instruction } from "./types.ts";
import { IO } from "./io.ts";

export class OS {
  private memory = new Memory();
  private io = new IO();
  private cpu = new CPU(this.memory, this.io);

  readMemory(address: number) {
    return this.memory.read(address);
  }

  readRecord(index: number) {
    return this.cpu.records[index];
  }

  loadProgram(asmProgram: string) {
    this.transform(asmProgram).forEach((instruction, index) => {
      const direction = this.memory.size - index - 1;
      this.memory.write(direction, instruction);
    });
  }

  run(show = false) {
    while (!this.cpu.halted) {
      const instruction = this.memory.read(this.memory.size - this.cpu.pc - 1);
      if (!instruction || (instruction[0] && !this.cpu.jumped)) break;

      this.cpu.execute(instruction);
      
      show && console.log(instruction);
    }
  }

  private transform(asmProgram: string) {
    const instructions: Instruction[] = [];
    const lines = asmProgram.split("\n").filter(Boolean);
    let pendingLabel;

    for (const [index, line] of lines.entries()) {
      const instruction = line.split(";")[0].trim();

      let [, label, operation, args] =
        /^(?:(\w+):\s*)?(?:([^\s]+)\s*)?(.*)?$/.exec(instruction) || [];

      if (!operation) {
        pendingLabel = label;
        continue;
      }

      if (pendingLabel) {
        label = pendingLabel;
        pendingLabel = undefined;
      }

      if (!label && index === 0) {
        label = 'START:';
      }

      instructions.push([label, operation, args?.trim() || ''] as Instruction);
    }

    return instructions;
  }
}
