import { useEffect, useMemo, useState } from 'react';
import { getRecipes, matchRecipes } from '../api/recipes.js';
import PantryMatcher from '../components/PantryMatcher.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import TagFilter from '../components/TagFilter.jsx';

const CUISINES = ['Persian', 'Chinese', 'Japanese'];

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]);
  const [activeTag, setActiveTag] = useState('All');
  const [pantry, setPantry] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getRecipes()
      .then((data) => {
        if (active) {
          setRecipes(data);
          setLoading(false);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const tags = useMemo(
    () => [...new Set(recipes.flatMap((recipe) => recipe.tags))].sort((a, b) => a.localeCompare(b)),
    [recipes]
  );

  const cuisineCounts = useMemo(
    () =>
      Object.fromEntries(
        CUISINES.map((cuisine) => [
          cuisine,
          recipes.filter((recipe) => recipe.tags.includes(cuisine)).length
        ])
      ),
    [recipes]
  );

  const taggedRecipes = useMemo(
    () => (activeTag === 'All' ? recipes : recipes.filter((recipe) => recipe.tags.includes(activeTag))),
    [recipes, activeTag]
  );

  const visibleRecipes = pantry ? pantry.results : taggedRecipes;

  async function handleSearch(value) {
    setError('');
    setQuery(value);
    setLoading(true);

    try {
      const data = await matchRecipes(value.split(','));
      setPantry(data);
    } catch (requestError) {
      setError(requestError.message);
      setPantry(null);
    } finally {
      setLoading(false);
    }
  }

  function clearPantry() {
    setPantry(null);
    setQuery('');
  }

  function changeTag(tag) {
    setActiveTag(tag);
    setPantry(null);
    setQuery('');
  }

  return (
    <div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">A small full-stack cookbook</span>
          <h1>Three kitchens, one RecipeBox.</h1>
          <p>
            Browse a focused collection of Persian, Chinese, and Japanese dishes. Save what
            you cook, filter by tag, and match recipes against the ingredients already in
            your kitchen.
          </p>
        </div>
        <div className="hero-stats">
          <div>
            <strong>{recipes.length}</strong>
            <span>recipes</span>
          </div>
          {CUISINES.map((cuisine) => (
            <div key={cuisine}>
              <strong>{cuisineCounts[cuisine]}</strong>
              <span>{cuisine}</span>
            </div>
          ))}
        </div>
      </section>

      <PantryMatcher
        onSearch={handleSearch}
        onClear={clearPantry}
        activeQuery={query}
        loading={loading}
      />

      {error && <div className="error-box">{error}</div>}

      {pantry && (
        <div className="result-note">
          <span>
            Pantry search: <strong>{query}</strong> - {pantry.results.length} matching recipes
          </span>
          <button type="button" className="text-button" onClick={clearPantry}>
            Show all recipes
          </button>
        </div>
      )}

      <section className="library">
        <div className="section-heading">
          <div>
            <span className="eyebrow">The collection</span>
            <h2>{pantry ? 'Pantry matches' : 'All recipes'}</h2>
          </div>
          <span className="count-pill">{visibleRecipes.length} shown</span>
        </div>

        <TagFilter tags={tags} active={activeTag} onChange={changeTag} />

        {loading ? (
          <div className="loading">Loading recipes...</div>
        ) : visibleRecipes.length ? (
          <div className="recipe-grid">
            {visibleRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} match={recipe.match} />
            ))}
          </div>
        ) : (
          <div className="empty-box">No recipes match this view.</div>
        )}
      </section>
    </div>
  );
}
