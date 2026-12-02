import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch for a 1 kg high-protein pizza: cheat-day taste, leg-day protein.
// The twist is the turn at the end — the only regret is not making two —
// which sells the eating while the named ingredients and amounts (250 g chicken,
// 150 g mozzarella, Greek-yogurt dough, 150 g protein) keep the protein claim
// concrete and believable, and "15 minutes in a home oven" keeps it practical.
const LINE = "Bake a whole kilo of pizza that eats like a cheat day and lifts like a leg day: Greek-yogurt dough, 250 g chicken breast, 150 g mozzarella — 150 g of protein, 15 minutes in a home oven, and the only thing you will regret is not making two.";
if (LINE.length < 1 || LINE.length > 600 || LINE.trim().length === 0) { throw new Error(`Entry must be 1-600 non-blank characters, got ${LINE.length}`); }
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
