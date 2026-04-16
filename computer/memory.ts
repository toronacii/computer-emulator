export class Memory {
  public size = 64;
  private memory = new Array(this.size).fill(undefined);

  write<T>(address: number, value: T) {
    if (address < this.memory.length) {
      this.memory[address] = value;
    } else {
      throw new Error("Address out of bounds");
    }
  }

  read(address: number) {
    if (address < this.memory.length) {
      return this.memory[address];
    } else {
      throw new Error("Address out of bounds");
    }
  }
}
