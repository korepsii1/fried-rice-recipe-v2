import { mkdirSync, writeFileSync } from "node:fs";

// SALTED EGG YOLK FRIED RICE — v2 (fresh build: the yolk IS the sauce,
// no soy sauce at all; butter + mashed salted yolks coat every grain gold).
const recipe = `SALTED EGG YOLK FRIED RICE — no soy sauce: the yolk IS the sauce.
Yolk butter: 3 salted egg yolks, mashed, 2 tbsp butter.
You need: 3 cups day-old jasmine rice, 12 prawns, peeled, 2 eggs, 1/2 cup sweetcorn, 4 garlic cloves, 8 curry leaves, 1 red chilli, 3 scallions, 1 tbsp oil.
1. Wok on highest heat 2 min till smoking. Fry prawns in 1 tbsp oil 90 sec till pink; remove.
2. Lower to medium, melt butter, mash in yolks, stir 30 sec till a golden sandy sauce forms.
3. Fry garlic, chilli, curry leaves in the yolk butter 20 sec till crisp and fragrant.
4. Turn heat to highest, add rice, toss 2 min till every grain is coated gold.
5. Push rice aside, scramble eggs 30 sec, fold through with prawns and sweetcorn, 1 min. Top with scallions.
Variations: diced chicken + salted egg, or mushrooms + extra yolk, vegetarian.
Tips: day-old chilled rice only — wet rice clumps. Wok smoking hot before rice goes in. No wet sauce at the end: the yolk butter must stay dry and sandy, never steamed.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe);
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
