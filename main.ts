// Quiet mornings reward patient hands and steady attention.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Midnight Peanut-Honey Toast
Use 1 slice of bread. Toast it until deep golden and crisp at the edges. While hot, spread 1 tablespoon peanut butter edge to edge so it melts into the crumb. Drizzle 1 teaspoon honey in a thin zigzag. Dust with 1/8 teaspoon cinnamon. Wait 20 seconds, then eat while the centre is warm, glossy and soft against the crunch.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
