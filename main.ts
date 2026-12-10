import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Dear friend,

I know that sick, quiet feeling after the first mistake — checking the chart again, hoping it will undo itself. It won't, and that doesn't make you foolish. Almost everyone here has a first loss they remember by heart.

Keep this one lesson: never risk money you need, or money you're trying to win back. Small and slow is not cowardice; it's how you stay in the game long enough to learn.

You are not the red candle, and this loss is not your name. Eat, sleep, step away. When you're ready, we'll look at it together — and you'll still be here, steadier than before.

— your friend, who's been there`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
