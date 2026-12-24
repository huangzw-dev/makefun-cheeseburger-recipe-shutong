// Author: 书童. A classic fast-food cheeseburger in one line: the wrap at
// the end is the trick — a minute of steam melts everything into itself.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Toast a soft bun, sear a thin salted patty, melt American cheese on top, add pickles, diced onion, ketchup and mustard, then wrap a minute to steam.";

if (line.length > 160) throw new Error(`too long: ${line.length} chars`);
if (line.includes("\n")) throw new Error("must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`chars=${line.length} words=${line.split(" ").length} limit=160 ok=true`);
console.log(line);
