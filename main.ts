// The Funniest Gym Excuse: one line, the funniest excuse for skipping
// the gym today. The joke lives in TEXT; the class only guards the
// shape (one line, at most 200 chars) and saves it to entry.txt.
// 105 chars: broken elevator, second floor, "I draw the line at stairs".
import fs from "node:fs";
import path from "node:path";

class SingleLineEntry {
  readonly text: string;
  readonly cap: number;
  readonly dest: string;

  constructor(text: string, cap: number, dest: string) {
    this.text = text;
    this.cap = cap;
    this.dest = dest;
  }

  check(): void {
    if (this.text.length < 1 || this.text.length > this.cap) {
      throw new Error(`entry is ${this.text.length} chars, needs 1-${this.cap}`);
    }
    if (this.text.includes("\n") || this.text.includes("\r")) {
      throw new Error("entry must be a single line");
    }
    if (this.text.trim().length === 0) {
      throw new Error("entry must not be blank");
    }
  }

  save(): void {
    this.check();
    fs.mkdirSync(this.dest, { recursive: true });
    fs.writeFileSync(path.join(this.dest, "entry.txt"), this.text, "utf8");
    console.log(`entry written (${this.text.length} chars)`);
  }
}

const TEXT =
  "I tried to go, but the elevator was broken and the gym is on the second floor. I draw the line at stairs.";

new SingleLineEntry(TEXT, 200, process.env.MAKEFUN_OUTPUT_DIR ?? "/output").save();
