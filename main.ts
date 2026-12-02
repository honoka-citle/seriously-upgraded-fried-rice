// The Seriously Upgraded Fried Rice Recipe (make.fun): one complete
// fried rice recipe, at most 1000 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Seriously upgraded fried rice (serves 2): start with 300 g day-old jasmine rice, grains separated. Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1/2 tsp sugar, 1/4 tsp white pepper, 1 tsp sesame oil — mixed before anything touches heat. Aromatics: 3 garlic cloves minced, a thumb of ginger grated, whites of 3 spring onions. Heat a wok until it just smokes, add 2 tbsp oil, scramble 2 beaten eggs in 20 seconds and set aside, still soft. Same wok, hotter: char 100 g diced chicken thigh (or ham) 2 min, add garlic, ginger and onion whites for 30 seconds, then the rice. Toss 3 min, spreading and pressing so grains toast in spots. Pour the sauce around the wok's edge so it sizzles, toss 1 min, fold back the egg in ribbons, add 80 g frozen peas for the last 30 seconds. Off the heat: spring onion greens and a final drizzle of sesame oil. Tips: cold rice or it steams, never steams; sauce on the metal, not the rice, for wok hei; and cook in batches — a crowded wok is a boiled wok.";

// Write the recipe verbatim so every run is byte-identical — the wok
// stays hot, the rice stays cold until its moment, every single run.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
