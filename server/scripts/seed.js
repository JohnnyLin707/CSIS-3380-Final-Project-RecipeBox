import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Recipe from '../models/Recipe.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/recipebox';

const recipes = [
  {
    title: 'Chelow Kabab (Saffron Rice with Grilled Kebab)',
    ingredients: [
      'basmati rice',
      'saffron threads',
      'unsalted butter',
      'ground beef',
      'onion',
      'plain yogurt',
      'lemon juice',
      'salt',
      'black pepper'
    ],
    steps: [
      'Soak the rice in cold water for 20 minutes, then drain.',
      'Boil the rice until tender, then steam it with melted butter and crushed saffron.',
      'Mix the beef with grated onion, yogurt, lemon juice, salt, and pepper.',
      'Shape the meat onto skewers and grill until browned and cooked through.',
      'Serve the kebab over saffron rice with extra butter on top.'
    ],
    tags: ['Persian', 'Main', 'Rice', 'Grill']
  },
  {
    title: 'Ghormeh Sabzi (Herb and Kidney Bean Stew)',
    ingredients: [
      'kidney beans',
      'parsley',
      'cilantro',
      'chives',
      'onion',
      'dried lime',
      'beef',
      'turmeric',
      'vegetable oil',
      'salt'
    ],
    steps: [
      'Soak the kidney beans overnight, then drain and set aside.',
      'Chop the parsley, cilantro, and chives finely, then saute them with onion and turmeric.',
      'Add the beef, beans, dried lime, salt, and enough water to cover.',
      'Simmer gently for 90 minutes until the beans are tender and the stew is thick.',
      'Serve with white rice or flatbread.'
    ],
    tags: ['Persian', 'Main', 'Stew', 'Beans']
  },
  {
    title: 'Fesenjan (Pomegranate and Walnut Stew)',
    ingredients: [
      'chicken thighs',
      'walnuts',
      'pomegranate molasses',
      'onion',
      'turmeric',
      'chicken broth',
      'sugar',
      'salt'
    ],
    steps: [
      'Grind the walnuts until they resemble coarse sand.',
      'Saute the onion and turmeric until soft, then add the chicken and brown lightly.',
      'Stir in the walnuts, pomegranate molasses, broth, sugar, and salt.',
      'Simmer for 60 minutes until the sauce is dark and glossy.',
      'Serve with steamed rice.'
    ],
    tags: ['Persian', 'Main', 'Stew', 'Nuts']
  },
  {
    title: 'Tahchin (Saffron Rice Cake)',
    ingredients: [
      'basmati rice',
      'plain yogurt',
      'saffron threads',
      'egg yolks',
      'unsalted butter',
      'dried barberries',
      'slivered almonds',
      'salt'
    ],
    steps: [
      'Parboil the rice, then drain and cool slightly.',
      'Whisk the yogurt, saffron, egg yolks, and salt in a large bowl.',
      'Fold the rice into the yogurt mixture until every grain is coated.',
      'Layer the rice in a buttered pot, scatter barberries and almonds inside, and dot with butter.',
      'Cook on low heat until a golden crust forms, then invert onto a plate.'
    ],
    tags: ['Persian', 'Main', 'Rice', 'Vegetarian']
  },
  {
    title: 'Ash Reshteh (Noodle and Herb Soup)',
    ingredients: [
      'thin egg noodles',
      'kidney beans',
      'chickpeas',
      'spinach',
      'parsley',
      'cilantro',
      'onion',
      'garlic',
      'vegetable broth',
      'dried mint'
    ],
    steps: [
      'Cook the beans and chickpeas until tender, then drain.',
      'Saute the onion and garlic, then add the chopped herbs and spinach.',
      'Pour in the broth and add the beans and chickpeas.',
      'Add the noodles and simmer until soft.',
      'Finish with dried mint stirred in just before serving.'
    ],
    tags: ['Persian', 'Soup', 'Vegetarian', 'Noodles']
  },
  {
    title: 'Baghali Polo (Dill and Fava Bean Rice)',
    ingredients: [
      'basmati rice',
      'fava beans',
      'fresh dill',
      'saffron threads',
      'unsalted butter',
      'onion',
      'salt'
    ],
    steps: [
      'Soak the rice and fava beans separately in cold water.',
      'Boil the rice until nearly tender, then drain.',
      'Chop the dill and onion finely.',
      'Layer the rice with beans, dill, onion, butter, saffron, and salt in a pot.',
      'Steam on low heat until fragrant and fluffy.'
    ],
    tags: ['Persian', 'Main', 'Rice', 'Vegetarian']
  },
  {
    title: 'Sholeh Zard (Saffron Rice Pudding)',
    ingredients: [
      'basmati rice',
      'sugar',
      'saffron threads',
      'unsalted butter',
      'cinnamon',
      'rose water',
      'slivered almonds',
      'water'
    ],
    steps: [
      'Rinse the rice, then cook it with water until very soft.',
      'Add sugar and crushed saffron, stirring constantly.',
      'Cook until the pudding thickens and holds a soft shape.',
      'Stir in butter and rose water.',
      'Serve warm or cold with cinnamon and almonds on top.'
    ],
    tags: ['Persian', 'Dessert', 'Vegetarian', 'Rice']
  },
  {
    title: 'Kung Pao Chicken',
    ingredients: [
      'chicken breast',
      'peanuts',
      'dried red chilies',
      'bell pepper',
      'scallions',
      'garlic',
      'ginger',
      'soy sauce',
      'rice vinegar',
      'sugar',
      'cornstarch'
    ],
    steps: [
      'Cut the chicken into small cubes and toss with cornstarch.',
      'Mix soy sauce, rice vinegar, sugar, and a splash of water into a sauce.',
      'Sear the chicken in a hot wok until browned.',
      'Add chilies, garlic, ginger, bell pepper, and scallions, then stir-fry briefly.',
      'Pour in the sauce, toss until glossy, and finish with peanuts.'
    ],
    tags: ['Chinese', 'Main', 'Spicy', 'Chicken']
  },
  {
    title: 'Mapo Tofu',
    ingredients: [
      'firm tofu',
      'ground pork',
      'doubanjiang',
      'Sichuan peppercorns',
      'garlic',
      'ginger',
      'scallions',
      'chicken broth',
      'cornstarch',
      'sesame oil'
    ],
    steps: [
      'Cut the tofu into cubes and soak briefly in warm water.',
      'Brown the pork with garlic, ginger, and doubanjiang in a wok.',
      'Add the broth and tofu, then simmer for five minutes.',
      'Stir in a cornstarch slurry until the sauce thickens.',
      'Finish with sesame oil, scallions, and crushed Sichuan peppercorns.'
    ],
    tags: ['Chinese', 'Main', 'Spicy', 'Tofu']
  },
  {
    title: 'Hot and Sour Soup',
    ingredients: [
      'shiitake mushrooms',
      'tofu',
      'bamboo shoots',
      'eggs',
      'chicken broth',
      'soy sauce',
      'rice vinegar',
      'white pepper',
      'cornstarch',
      'scallions'
    ],
    steps: [
      'Slice the mushrooms, tofu, and bamboo shoots into thin strips.',
      'Bring the broth to a boil with soy sauce, rice vinegar, and white pepper.',
      'Add the mushrooms, tofu, and bamboo shoots, then simmer for five minutes.',
      'Pour in a cornstarch slurry and stir until the soup thickens.',
      'Drizzle in beaten eggs and finish with scallions.'
    ],
    tags: ['Chinese', 'Soup', 'Spicy']
  },
  {
    title: 'Tomato and Egg Stir-Fry',
    ingredients: [
      'tomatoes',
      'eggs',
      'scallions',
      'sugar',
      'salt',
      'vegetable oil',
      'sesame oil'
    ],
    steps: [
      'Beat the eggs with a pinch of salt.',
      'Scramble the eggs in oil until just set, then remove from the pan.',
      'Cook the tomatoes with sugar and salt until juicy.',
      'Return the eggs to the pan and toss to combine.',
      'Finish with scallions and a few drops of sesame oil.'
    ],
    tags: ['Chinese', 'Main', 'Vegetarian', 'Quick']
  },
  {
    title: 'Braised Pork Belly',
    ingredients: [
      'pork belly',
      'soy sauce',
      'dark soy sauce',
      'rock sugar',
      'ginger',
      'scallions',
      'star anise',
      'cooking wine',
      'water'
    ],
    steps: [
      'Cut the pork belly into thick slices.',
      'Sear the slices until the edges are browned.',
      'Add soy sauce, dark soy sauce, rock sugar, ginger, scallions, and star anise.',
      'Pour in cooking wine and water to cover.',
      'Braise on low heat until tender and glossy.'
    ],
    tags: ['Chinese', 'Main', 'Slow']
  },
  {
    title: 'Dry-Fried Green Beans',
    ingredients: [
      'green beans',
      'ground pork',
      'dried red chilies',
      'garlic',
      'scallions',
      'soy sauce',
      'sesame oil',
      'vegetable oil'
    ],
    steps: [
      'Trim the green beans and cut them into short lengths.',
      'Fry the beans in oil until blistered, then drain.',
      'Brown the pork with chilies, garlic, and scallions.',
      'Return the beans and add soy sauce.',
      'Toss until coated and finish with sesame oil.'
    ],
    tags: ['Chinese', 'Side', 'Spicy']
  },
  {
    title: 'Scallion Pancakes',
    ingredients: [
      'all-purpose flour',
      'water',
      'scallions',
      'vegetable oil',
      'salt',
      'sesame oil'
    ],
    steps: [
      'Mix flour, water, and salt into a soft dough, then rest for 20 minutes.',
      'Roll the dough thin, brush with oil and sesame oil, then scatter scallions on top.',
      'Roll the dough into a spiral, then flatten it into a pancake.',
      'Pan-fry until both sides are crisp and golden.',
      'Slice into wedges before serving.'
    ],
    tags: ['Chinese', 'Snack', 'Vegetarian', 'Quick']
  },
  {
    title: 'Miso Ramen',
    ingredients: [
      'ramen noodles',
      'red miso paste',
      'chicken broth',
      'garlic',
      'ginger',
      'sesame oil',
      'corn',
      'cheese',
      'scallions',
      'soft-boiled egg',
      'pork belly'
    ],
    steps: [
      'Cook the ramen noodles according to the package directions.',
      'Saute garlic and ginger in sesame oil, then whisk in the miso paste.',
      'Add the broth and simmer for five minutes.',
      'Divide the noodles between bowls and pour the broth over them.',
      'Top with corn, cheese, scallions, egg, and pork belly.'
    ],
    tags: ['Japanese', 'Main', 'Noodles', 'Soup']
  },
  {
    title: 'Chicken Teriyaki',
    ingredients: [
      'chicken thighs',
      'soy sauce',
      'mirin',
      'sake',
      'sugar',
      'sesame seeds',
      'scallions'
    ],
    steps: [
      'Mix soy sauce, mirin, sake, and sugar in a small bowl.',
      'Sear the chicken until browned on both sides.',
      'Pour the sauce into the pan and simmer until it coats the chicken.',
      'Slice the chicken and spoon the remaining sauce on top.',
      'Finish with sesame seeds and scallions.'
    ],
    tags: ['Japanese', 'Main', 'Chicken', 'Quick']
  },
  {
    title: 'Okonomiyaki (Savory Pancake)',
    ingredients: [
      'cabbage',
      'all-purpose flour',
      'eggs',
      'water',
      'bonito flakes',
      'scallions',
      'pork belly',
      'okonomiyaki sauce',
      'Japanese mayonnaise'
    ],
    steps: [
      'Chop the cabbage and scallions into small pieces.',
      'Mix flour, eggs, and water into a batter, then fold in the vegetables.',
      'Cook the batter in a skillet and place pork belly on top.',
      'Flip and cook until the pancake is set and browned.',
      'Brush with sauce, add mayonnaise, and finish with bonito flakes.'
    ],
    tags: ['Japanese', 'Main', 'Quick']
  },
  {
    title: 'Miso Soup',
    ingredients: [
      'white miso paste',
      'vegetarian dashi stock',
      'silken tofu',
      'wakame',
      'scallions'
    ],
    steps: [
      'Soak the wakame in water until soft, then drain.',
      'Heat the dashi stock without boiling it.',
      'Add the tofu cubes and wakame.',
      'Dissolve the miso paste in a ladle of hot stock, then stir it back in.',
      'Serve immediately with scallions on top.'
    ],
    tags: ['Japanese', 'Soup', 'Vegetarian', 'Quick']
  },
  {
    title: 'Salmon Rice Bowl',
    ingredients: [
      'salmon fillet',
      'sushi rice',
      'rice vinegar',
      'soy sauce',
      'mirin',
      'avocado',
      'cucumber',
      'sesame seeds',
      'nori'
    ],
    steps: [
      'Cook the sushi rice and season it with rice vinegar.',
      'Mix soy sauce and mirin, then brush it over the salmon.',
      'Broil the salmon until it flakes easily.',
      'Slice the avocado and cucumber.',
      'Serve the rice in bowls and top with salmon, vegetables, sesame seeds, and nori.'
    ],
    tags: ['Japanese', 'Main', 'Seafood', 'Rice']
  },
  {
    title: 'Pork Gyoza',
    ingredients: [
      'gyoza wrappers',
      'ground pork',
      'cabbage',
      'garlic',
      'ginger',
      'soy sauce',
      'sesame oil',
      'scallions',
      'vegetable oil'
    ],
    steps: [
      'Finely chop the cabbage and mix it with pork, garlic, ginger, soy sauce, sesame oil, and scallions.',
      'Place a spoonful of filling in each wrapper and pleat the edges closed.',
      'Pan-fry the gyoza until the bottoms are golden.',
      'Add a splash of water, cover, and steam until the filling is cooked.',
      'Serve with extra soy sauce on the side.'
    ],
    tags: ['Japanese', 'Appetizer', 'Pork', 'Quick']
  }
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  await Recipe.deleteMany({});
  await Recipe.insertMany(recipes);
  console.log(`Seeded ${recipes.length} recipes.`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});
