export class IO {
  input(): number {
    const buffer = new Uint8Array(1024);
    const n = Deno.stdin.readSync(buffer);

    if (n === null) {
      throw new Error("No input provided");
    }

    const input = new TextDecoder().decode(buffer.subarray(0, n)).trim();
    return parseInt(input, 10);
  }

  output<T extends string>(value: T) {
    const buffer = new TextEncoder().encode(value);
    Deno.stdout.writeSync(buffer)
  }
}
