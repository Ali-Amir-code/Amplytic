export class History<T> {
  private past: T[] = [];
  private future: T[] = [];

  constructor(private present: T) {}

  commit(next: T): T {
    this.past.push(this.present);
    this.present = next;
    this.future = [];
    return this.present;
  }

  undo(): T | null {
    const prev = this.past.pop();
    if (!prev) return null;
    this.future.push(this.present);
    this.present = prev;
    return this.present;
  }

  redo(): T | null {
    const next = this.future.pop();
    if (!next) return null;
    this.past.push(this.present);
    this.present = next;
    return this.present;
  }
}
