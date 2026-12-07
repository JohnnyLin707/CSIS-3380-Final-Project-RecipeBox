import express from 'express';
import Recipe from '../models/Recipe.js';

const router = express.Router();

function normalize(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ');
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function cleanArray(value) {
  const items = Array.isArray(value) ? value : String(value || '').split(/[\n,]/);
  return items.map((item) => String(item).trim()).filter(Boolean);
}

function buildRecipeData(body) {
  const data = {
    title: String(body.title || '').trim(),
    ingredients: cleanArray(body.ingredients),
    steps: cleanArray(body.steps),
    tags: cleanArray(body.tags)
  };

  if (!data.title) throw new Error('Title is required.');
  if (!data.ingredients.length) throw new Error('At least one ingredient is required.');
  if (!data.steps.length) throw new Error('At least one step is required.');

  return data;
}

function ingredientMatches(recipeIngredient, wanted) {
  const stored = normalize(recipeIngredient);
  if (!stored || !wanted) return false;
  return stored === wanted || stored.includes(wanted) || wanted.includes(stored);
}

router.get('/', async (req, res, next) => {
  try {
    const tag = String(req.query.tag || '').trim();
    const filter = tag
      ? { tags: { $regex: new RegExp('^' + escapeRegExp(tag) + '$', 'i') } }
      : {};
    const recipes = await Recipe.find(filter).sort({ title: 1 });
    res.json(recipes);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found.' });
    res.json(recipe);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const data = buildRecipeData(req.body);
    const recipe = await Recipe.create(data);
    res.status(201).json(recipe);
  } catch (error) {
    if (error.message.includes('required')) {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const data = buildRecipeData(req.body);
    const recipe = await Recipe.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true
    });
    if (!recipe) return res.status(404).json({ message: 'Recipe not found.' });
    res.json(recipe);
  } catch (error) {
    if (error.message.includes('required')) {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found.' });
    res.json({ ok: true, message: 'Recipe deleted.' });
  } catch (error) {
    next(error);
  }
});

router.post('/match', async (req, res, next) => {
  try {
    const wanted = cleanArray(req.body.ingredients).map(normalize).filter(Boolean);

    if (!wanted.length) {
      return res.status(400).json({ message: 'Provide at least one ingredient.' });
    }

    const recipes = await Recipe.find({});
    const results = recipes
      .map((recipe) => {
        const matched = wanted.filter((item) =>
          recipe.ingredients.some((owned) => ingredientMatches(owned, item))
        );
        const missing = wanted.filter((item) => !matched.includes(item));
        const coverage = Math.round((matched.length / wanted.length) * 100);

        return {
          ...recipe.toObject(),
          match: {
            matched,
            missing,
            coverage,
            count: matched.length
          }
        };
      })
      .filter((recipe) => recipe.match.count > 0)
      .sort(
        (a, b) =>
          b.match.count - a.match.count ||
          b.match.coverage - a.match.coverage ||
          a.title.localeCompare(b.title)
      );

    res.json({ query: wanted, results });
  } catch (error) {
    next(error);
  }
});

export default router;
