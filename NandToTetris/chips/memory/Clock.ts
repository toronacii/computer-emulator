export class Clock {
  private ticks = new Set<Tick>();
  private intervalId: number | null = null;
  private isRunning = false;
  private value = 0;
  private symbol = "+";

  constructor(private interval: number) {}

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.intervalId = setInterval(() => this.tick(), this.interval);
  }

  pause() {
    if (!this.isRunning) return;
    clearInterval(this.intervalId!);
    this.isRunning = false;
  }

  stop() {
    this.pause();
    this.intervalId = null;
    this.value = 0;
    this.symbol = "+";
  }

  reset() {
    this.stop();
    this.start();
  }

  register(tick: Tick) {
    this.ticks.add(tick);

    return () => this.ticks.delete(tick);
  }

  clear() {
    this.ticks.clear();
  }

  tick() {
    const tickName = this.value + this.symbol;
    console.log({ tickName });

    this.symbol = this.symbol === "+" ? "" : "+";
    this.value = this.symbol === "" ? this.value + 1 : this.value;

    this.ticks.forEach((tick) => tick(tickName));
  }
}

type Tick = (t: string) => void;
