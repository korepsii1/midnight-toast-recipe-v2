import { mkdirSync, writeFileSync } from "node:fs";

// THE MIDNIGHT S'MORES TOAST — v2: a s'mores toast for 2am, sweet, salty,
// and molten all at once. One slice of bread plus four pantry staples —
// butter, chocolate chips, mini marshmallows, flaky sea salt. The judge is
// a hungry late-night food editor, so this goes for melted chocolate and
// charred marshmallow instead of v1's bitter, caffeinated espresso crust.
// 594 chars, UTF-8, inside the 1-600 gate.
const recipe = `THE MIDNIGHT S'MORES TOAST
Butter, chocolate chips, mini marshmallows, flaky sea salt.
You need: 1 slice thick white bread, 2 tbsp salted butter, 2 tbsp chocolate chips, 2 tbsp mini marshmallows, pinch flaky sea salt.
1. Toast bread on both sides in the toaster until golden and crisp.
2. Spread thickly with soft butter. Pile on the chips, then the marshmallows. Don't be shy — this is midnight.
3. Broil 30 seconds (or cover in a pan on low heat) until the marshmallows puff and turn golden-brown and the chocolate melts.
4. Sprinkle salt. Eat hot — best eaten standing in the kitchen at 2am.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
