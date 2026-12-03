import { mkdirSync, writeFileSync } from "node:fs";

// One complete fried rice recipe that turns a plain bowl of cooked rice
// into a seriously upgraded fried rice: exact amounts, steps with times
// and heat levels, two variations, three tips for separate, smoky grains.
// Wok hei comes from the undisturbed 2-minute fry on high heat.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "Seriously Upgraded Fried Rice: 3 cups day-old rice, 2 eggs, 150g diced chicken, 1 cup mixed veg (peas, carrots, corn), 3 spring onions, 3 garlic cloves, 2 tbsp soy sauce, 1 tbsp oyster sauce, 1 tsp sesame oil, 1 tbsp cooking oil. Heat oil on high; scramble eggs 1 min, set aside. Fry chicken 3 min; add garlic and veg, 2 min. Add rice, press flat, fry undisturbed 2 min for smoky wok hei; toss with soy and oyster sauce 2 min. Fold in egg, spring onions, sesame oil. Variations: (1) swap chicken for prawns and add chilli; (2) kimchi and gochujang for a spicy Korean twist. Tips: day-old rice only, fresh rice steams soggy; hottest wok possible for separate grains; pour sauce around the wok edge, not on the rice."
);
