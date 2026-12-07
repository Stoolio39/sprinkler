// Vegetarian recipes. Every recipe is meat- and fish-free; `vegan` marks those with no animal products.
// Note: traditional Parmigiano-Reggiano and some other cheeses (including some mozzarella and feta) are made
// with animal rennet, so the app reminds cooks to check labels for vegetarian cheese.
window.SPRINKLER_RECIPES = [
  {
    name: "Shakshuka",
    course: "Breakfast",
    origin: "North Africa and the Middle East",
    vegan: false,
    serves: 2,
    time: "30 min",
    ingredients: ["2 tbsp olive oil", "1 onion, sliced", "1 red pepper, sliced", "2 garlic cloves, chopped", "1 tsp ground cumin", "1 tsp sweet paprika", "400 g tin chopped tomatoes", "4 eggs", "Salt and pepper", "Fresh coriander or parsley"],
    steps: ["Soften the onion and pepper in the oil over a medium heat for about 8 minutes.", "Add the garlic, cumin and paprika and cook for 1 minute.", "Add the tomatoes, season and simmer for 10 minutes until thickened.", "Make four hollows in the sauce, crack an egg into each, cover and cook for 5–8 minutes until the whites are set.", "Scatter with herbs and serve with bread."]
  },
  {
    name: "Caprese salad",
    course: "Starter",
    origin: "Campania, Italy",
    vegan: false,
    serves: 2,
    time: "10 min",
    ingredients: ["2 large ripe tomatoes", "125 g mozzarella", "A handful of fresh basil leaves", "2 tbsp extra virgin olive oil", "Flaky salt and black pepper"],
    steps: ["Slice the tomatoes and mozzarella about 1 cm thick.", "Arrange them alternately on a plate, tucking basil leaves between the slices.", "Drizzle with olive oil and season just before serving."]
  },
  {
    name: "Minestrone",
    course: "Soup",
    origin: "Italy",
    vegan: true,
    serves: 4,
    time: "50 min",
    ingredients: ["2 tbsp olive oil", "1 onion, 2 carrots and 2 celery sticks, diced", "2 garlic cloves, chopped", "1 courgette, diced", "400 g tin chopped tomatoes", "1.2 litres vegetable stock", "400 g tin cannellini beans, drained", "75 g small pasta", "2 handfuls of shredded cabbage or kale", "Salt, pepper and fresh basil"],
    steps: ["Cook the onion, carrot and celery gently in the oil for 10 minutes.", "Add the garlic and courgette and cook for 3 minutes.", "Add the tomatoes and stock and simmer for 15 minutes.", "Add the beans, pasta and cabbage and simmer until the pasta is tender, about 10 minutes.", "Season, and serve with basil (and grated vegetarian hard cheese if not vegan)."]
  },
  {
    name: "Mushroom risotto",
    course: "Main",
    origin: "Northern Italy",
    vegan: false,
    serves: 4,
    time: "40 min",
    ingredients: ["1.2 litres hot vegetable stock", "2 tbsp olive oil", "30 g butter", "1 onion, finely chopped", "300 g mushrooms, sliced", "2 garlic cloves, chopped", "300 g risotto rice (Arborio or Carnaroli)", "125 ml dry white wine", "50 g vegetarian hard cheese, grated", "Parsley, salt and pepper"],
    steps: ["Fry the mushrooms in half the oil until golden; set aside.", "Soften the onion in the remaining oil and half the butter, then add the garlic.", "Stir in the rice for 1–2 minutes, then add the wine and let it bubble away.", "Add the stock a ladleful at a time, stirring, waiting until each is absorbed, for about 18–20 minutes.", "Stir in the mushrooms, the remaining butter and the cheese. Rest for 2 minutes, season and add parsley."]
  },
  {
    name: "Chana masala",
    course: "Main",
    origin: "North India",
    vegan: true,
    serves: 4,
    time: "35 min",
    ingredients: ["2 tbsp vegetable oil", "1 tsp cumin seeds", "1 onion, finely chopped", "3 garlic cloves and a thumb of ginger, grated", "1 green chilli, chopped", "2 tsp ground coriander", "1 tsp ground turmeric", "1 tsp garam masala", "400 g tin chopped tomatoes", "2 × 400 g tins chickpeas, drained", "Lemon juice, salt and fresh coriander"],
    steps: ["Heat the oil and fry the cumin seeds until they sizzle.", "Add the onion and cook until golden, about 10 minutes.", "Add the garlic, ginger, chilli, ground coriander and turmeric and cook for 1 minute.", "Add the tomatoes and cook down for 5 minutes, then add the chickpeas and 200 ml water. Simmer for 15 minutes.", "Stir in the garam masala, lemon juice and salt. Garnish with coriander and serve with rice or flatbread."]
  },
  {
    name: "Ratatouille",
    course: "Main",
    origin: "Provence, France",
    vegan: true,
    serves: 4,
    time: "1 hr",
    ingredients: ["4 tbsp olive oil", "1 aubergine, cubed", "2 courgettes, cubed", "1 onion, sliced", "2 peppers, cubed", "3 garlic cloves, sliced", "400 g tin chopped tomatoes (or 5 fresh tomatoes)", "1 tsp herbes de Provence or fresh thyme", "Basil, salt and pepper"],
    steps: ["Fry the aubergine and then the courgettes separately in some of the oil until lightly browned; set aside.", "In the same pan, soften the onion and peppers, then add the garlic.", "Add the tomatoes and herbs and simmer for 10 minutes.", "Return the aubergine and courgette and simmer gently for 20–25 minutes.", "Season, add torn basil and serve warm or at room temperature."]
  },
  {
    name: "Spanakopita",
    course: "Main",
    origin: "Greece",
    vegan: false,
    serves: 6,
    time: "1 hr 15 min",
    ingredients: ["500 g spinach", "1 bunch spring onions, chopped", "A handful each of dill and parsley, chopped", "200 g feta, crumbled", "2 eggs, beaten", "Nutmeg and black pepper", "270 g filo pastry", "80 g butter, melted (or olive oil)"],
    steps: ["Wilt the spinach, squeeze out all the liquid and chop it.", "Mix with the spring onions, herbs, feta, eggs, nutmeg and pepper.", "Line a baking dish with half the filo sheets, brushing each with butter.", "Spread over the filling, cover with the remaining buttered sheets and score the top into portions.", "Bake at 180 °C (fan 160 °C) for 40–45 minutes until crisp and golden."]
  },
  {
    name: "Guacamole",
    course: "Starter",
    origin: "Mexico",
    vegan: true,
    serves: 4,
    time: "10 min",
    ingredients: ["3 ripe avocados", "1 lime, juiced", "½ small red onion, finely chopped", "1 green chilli, finely chopped", "1 tomato, deseeded and diced", "A handful of coriander, chopped", "Salt"],
    steps: ["Mash the avocados roughly with the lime juice.", "Stir in the onion, chilli, tomato and coriander.", "Season with salt and serve immediately with tortilla chips."]
  },
  {
    name: "Tofu and vegetable stir-fry",
    course: "Main",
    origin: "East Asian style",
    vegan: true,
    serves: 2,
    time: "25 min",
    ingredients: ["280 g firm tofu, pressed and cubed", "1 tbsp cornflour", "2 tbsp vegetable oil", "1 red pepper, sliced", "1 head broccoli, in small florets", "100 g mangetout", "2 garlic cloves and a thumb of ginger, grated", "3 tbsp soy sauce", "1 tbsp rice vinegar", "1 tsp sesame oil", "Spring onions and sesame seeds"],
    steps: ["Toss the tofu in cornflour and fry in half the oil until crisp; set aside.", "Stir-fry the vegetables in the remaining oil over a high heat for 3–4 minutes.", "Add the garlic and ginger for 30 seconds.", "Return the tofu, add the soy sauce, vinegar and sesame oil and toss to coat.", "Top with spring onions and sesame seeds; serve with rice or noodles."]
  },
  {
    name: "Tiramisu (no raw egg)",
    course: "Dessert",
    origin: "Veneto, Italy",
    vegan: false,
    serves: 6,
    time: "20 min + 4 hr chilling",
    ingredients: ["250 g mascarpone", "300 ml double cream", "60 g icing sugar", "1 tsp vanilla extract", "250 ml strong coffee, cooled", "200 g sponge fingers (savoiardi)", "Cocoa powder for dusting"],
    steps: ["Whip the mascarpone, cream, icing sugar and vanilla to soft peaks.", "Dip half the sponge fingers briefly in the coffee and lay them in a dish.", "Spread over half the cream, then repeat with the remaining fingers and cream.", "Chill for at least 4 hours.", "Dust generously with cocoa before serving."]
  },
  {
    name: "Overnight oats",
    course: "Breakfast",
    origin: "Switzerland (inspired by Bircher muesli)",
    vegan: true,
    serves: 2,
    time: "5 min + overnight",
    ingredients: ["100 g rolled oats", "250 ml oat or other plant milk", "2 tbsp chia seeds", "1 tbsp maple syrup", "½ tsp cinnamon", "Berries, sliced banana or grated apple to serve"],
    steps: ["Stir the oats, milk, chia seeds, maple syrup and cinnamon together in a jar or bowl.", "Cover and refrigerate overnight.", "Loosen with a splash of milk if needed and top with fruit."]
  },
  {
    name: "Fluffy pancakes",
    course: "Breakfast",
    origin: "North America",
    vegan: false,
    serves: 4,
    time: "25 min",
    ingredients: ["200 g plain flour", "2 tsp baking powder", "1 tbsp sugar", "Pinch of salt", "1 egg", "250 ml milk", "30 g butter, melted, plus extra for frying", "Maple syrup and fruit to serve"],
    steps: ["Whisk the flour, baking powder, sugar and salt in a bowl.", "Whisk the egg, milk and melted butter separately, then stir into the dry ingredients until just combined; a few lumps are fine.", "Heat a lightly buttered frying pan over a medium heat and cook ladlefuls of batter until bubbles appear on top, about 2 minutes.", "Flip and cook for 1 minute more. Serve warm with maple syrup and fruit."]
  },
  {
    name: "Hummus",
    course: "Starter",
    origin: "Levant",
    vegan: true,
    serves: 6,
    time: "10 min",
    ingredients: ["400 g tin chickpeas, drained (keep the liquid)", "3 tbsp tahini", "1 lemon, juiced", "1 garlic clove", "½ tsp ground cumin", "2 tbsp olive oil, plus extra to serve", "Salt and paprika"],
    steps: ["Blend the chickpeas, tahini, lemon juice, garlic, cumin and salt in a food processor.", "With the motor running, add the olive oil and enough chickpea liquid or cold water to make it smooth and creamy.", "Taste and adjust the lemon and salt.", "Serve drizzled with olive oil and dusted with paprika, with warm flatbread."]
  },
  {
    name: "Tomato bruschetta",
    course: "Starter",
    origin: "Central Italy",
    vegan: true,
    serves: 4,
    time: "15 min",
    ingredients: ["4 ripe tomatoes, diced", "A handful of basil, torn", "3 tbsp extra virgin olive oil", "1 tsp red wine vinegar (optional)", "8 slices of rustic bread", "1 garlic clove, halved", "Salt and pepper"],
    steps: ["Mix the tomatoes, basil, 2 tbsp of the oil and the vinegar; season and leave for 10 minutes.", "Toast or grill the bread until crisp.", "Rub each slice with the cut garlic and drizzle with the remaining oil.", "Spoon over the tomatoes just before serving."]
  },
  {
    name: "Gazpacho",
    course: "Soup",
    origin: "Andalusia, Spain",
    vegan: true,
    serves: 4,
    time: "15 min + 2 hr chilling",
    ingredients: ["1 kg ripe tomatoes, roughly chopped", "1 cucumber, peeled and chopped", "1 green pepper, chopped", "1 garlic clove", "50 g stale white bread, soaked in water and squeezed", "2 tbsp sherry vinegar", "100 ml extra virgin olive oil", "Salt"],
    steps: ["Blend the tomatoes, cucumber, pepper, garlic and bread until very smooth.", "With the blender running, add the vinegar and then the olive oil in a thin stream. Season with salt.", "Push through a sieve for a silkier soup, if you like.", "Chill for at least 2 hours and serve cold, topped with diced cucumber and a drizzle of oil."]
  },
  {
    name: "Red lentil soup",
    course: "Soup",
    origin: "Turkey (mercimek çorbası style)",
    vegan: true,
    serves: 4,
    time: "35 min",
    ingredients: ["2 tbsp olive oil", "1 onion, chopped", "1 carrot, chopped", "2 garlic cloves, chopped", "1 tbsp tomato purée", "1 tsp ground cumin", "1 tsp paprika or chilli flakes", "200 g red lentils, rinsed", "1.2 litres vegetable stock", "Lemon wedges and fresh mint or parsley"],
    steps: ["Soften the onion and carrot in the oil for 8 minutes, then add the garlic.", "Stir in the tomato purée and spices for 1 minute.", "Add the lentils and stock, bring to the boil and simmer for 20 minutes until the lentils collapse.", "Blend until smooth, season, and serve with lemon and herbs."]
  },
  {
    name: "Falafel",
    course: "Main",
    origin: "Middle East",
    vegan: true,
    serves: 4,
    time: "40 min + overnight soaking",
    ingredients: ["250 g dried chickpeas, soaked overnight in plenty of water (not tinned)", "1 small onion, roughly chopped", "3 garlic cloves", "A large handful each of parsley and coriander", "2 tsp ground cumin", "1 tsp ground coriander", "1 tsp salt", "½ tsp baking powder", "Vegetable oil for frying"],
    steps: ["Drain the soaked chickpeas well and pat dry.", "Pulse with the onion, garlic, herbs, spices and salt in a food processor until finely chopped but not a paste.", "Stir in the baking powder and chill for 30 minutes.", "Shape into small patties and fry in 3–4 cm of hot oil (about 175 °C) for 3–4 minutes until deep golden.", "Serve in flatbread with salad, pickles and tahini sauce."]
  },
  {
    name: "Black bean tacos",
    course: "Main",
    origin: "Mexican style",
    vegan: true,
    serves: 4,
    time: "25 min",
    ingredients: ["1 tbsp oil", "1 red onion, chopped", "2 garlic cloves, chopped", "1 tsp ground cumin", "1 tsp smoked paprika", "2 × 400 g tins black beans, drained", "1 lime", "8 corn tortillas", "Shredded cabbage, avocado, salsa and coriander to serve"],
    steps: ["Soften the onion in the oil, then add the garlic and spices for 1 minute.", "Add the beans and a splash of water; cook for 5 minutes, lightly mashing some of the beans.", "Season and add a squeeze of lime.", "Warm the tortillas in a dry pan and fill with the beans and toppings."]
  },
  {
    name: "Pizza Margherita",
    course: "Main",
    origin: "Naples, Italy",
    vegan: false,
    serves: 4,
    time: "30 min + 1½ hr rising",
    ingredients: ["500 g strong white or '00' flour", "7 g sachet fast-action dried yeast", "1 tsp salt", "325 ml lukewarm water", "1 tbsp olive oil", "400 g tin plum tomatoes, crushed and seasoned", "250 g mozzarella, torn", "Fresh basil and extra olive oil"],
    steps: ["Mix the flour, yeast and salt, add the water and oil and knead for 10 minutes until smooth.", "Cover and leave to rise for about 1½ hours until doubled.", "Heat the oven to its highest setting (ideally 250 °C or more) with a baking tray or stone inside.", "Divide the dough into 4 and stretch each thinly. Top with a little tomato and mozzarella.", "Bake for 8–10 minutes until blistered. Finish with basil and a drizzle of oil."]
  },
  {
    name: "Aloo gobi",
    course: "Main",
    origin: "Punjab, India and Pakistan",
    vegan: true,
    serves: 4,
    time: "40 min",
    ingredients: ["3 tbsp vegetable oil", "1 tsp cumin seeds", "1 onion, chopped", "2 garlic cloves and a thumb of ginger, grated", "1 tsp ground turmeric", "1 tsp ground coriander", "½ tsp chilli powder", "2 tomatoes, chopped", "500 g potatoes, cubed", "1 cauliflower, in florets", "1 tsp garam masala", "Salt and fresh coriander"],
    steps: ["Fry the cumin seeds in the oil until they sizzle, then add the onion and cook until soft.", "Add the garlic, ginger and ground spices for 1 minute, then the tomatoes; cook to a thick paste.", "Add the potatoes, cauliflower, salt and a splash of water. Cover and cook on a low heat for 20–25 minutes, stirring occasionally, until tender.", "Sprinkle with garam masala and coriander."]
  },
  {
    name: "Mushroom stroganoff",
    course: "Main",
    origin: "Russian style",
    vegan: false,
    serves: 4,
    time: "25 min",
    ingredients: ["2 tbsp olive oil", "1 onion, sliced", "2 garlic cloves, chopped", "500 g mixed mushrooms, sliced", "2 tsp paprika", "150 ml vegetable stock", "1 tsp Dijon mustard", "150 ml soured cream", "Parsley, salt and pepper", "Rice or tagliatelle to serve"],
    steps: ["Soften the onion in the oil, then add the garlic.", "Turn up the heat, add the mushrooms and cook until golden and any liquid has evaporated.", "Stir in the paprika, then the stock and mustard; simmer for 3 minutes.", "Lower the heat, stir in the soured cream and warm through without boiling. Season and add parsley."]
  },
  {
    name: "Apple crumble",
    course: "Dessert",
    origin: "Britain",
    vegan: false,
    serves: 6,
    time: "55 min",
    ingredients: ["1 kg cooking or eating apples, peeled and sliced", "50 g sugar for the fruit", "1 tsp cinnamon", "200 g plain flour", "100 g cold butter, diced", "100 g demerara or soft brown sugar", "50 g rolled oats (optional)", "Custard or cream to serve"],
    steps: ["Heat the oven to 190 °C (fan 170 °C).", "Toss the apples with the sugar and cinnamon and put them in a baking dish.", "Rub the butter into the flour until it resembles breadcrumbs, then stir in the sugar and oats.", "Scatter the crumble over the fruit and bake for 35–40 minutes until golden and bubbling."]
  },
  {
    name: "Mango sticky rice",
    course: "Dessert",
    origin: "Thailand",
    vegan: true,
    serves: 4,
    time: "40 min + 4 hr soaking",
    ingredients: ["200 g glutinous (sticky) rice, soaked for at least 4 hours", "400 ml tin coconut milk", "60 g sugar", "½ tsp salt", "2 ripe mangoes, peeled and sliced", "Toasted sesame seeds or mung beans to garnish"],
    steps: ["Drain the rice and steam it in a muslin-lined steamer for 20–25 minutes until tender.", "Meanwhile, warm 300 ml of the coconut milk with the sugar and ½ tsp salt until dissolved; do not boil.", "Stir the hot rice into the sweet coconut milk, cover and leave for 15 minutes to absorb.", "Warm the remaining coconut milk with a pinch of salt to make a topping sauce.", "Serve the rice with mango, spoon over the sauce and sprinkle with sesame seeds."]
  }
];
