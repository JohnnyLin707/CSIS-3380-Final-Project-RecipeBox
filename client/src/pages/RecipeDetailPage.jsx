import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteRecipe, getRecipe } from '../api/recipes.js';

const CUISINES = ['Persian', 'Chinese', 'Japanese'];

export default function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getRecipe(id)
      .then((data) => {
        if (active) {
          setRecipe(data);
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
  }, [id]);

  async function handleDelete() {
    if (!window.confirm('Delete this recipe?')) return;

    try {
      await deleteRecipe(id);
      navigate('/');
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  if (loading) return <div className="loading">Loading recipe...</div>;
  if (error) return <div className="error-box">{error}</div>;
  if (!recipe) return <div className="empty-box">Recipe not found.</div>;

  const cuisine = recipe.tags.find((tag) => CUISINES.includes(tag)) || 'Other';

  return (
    <article className={`detail-page cuisine-${cuisine.toLowerCase()}`}>
      <div className="detail-header">
        <Link to="/" className="back-link">
          Back to all recipes
        </Link>
        <span className="cuisine-label">{cuisine}</span>
        <h1>{recipe.title}</h1>
        <div className="tag-row">
          {recipe.tags.map((tag) => (
            <span className="chip" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <p className="detail-meta">
          {recipe.ingredients.length} ingredients - {recipe.steps.length} steps
        </p>
      </div>

      <div className="detail-actions">
        <Link className="btn btn-light" to={`/recipes/${recipe._id}/edit`}>
          Edit recipe
        </Link>
        <button type="button" className="btn btn-danger" onClick={handleDelete}>
          Delete recipe
        </button>
      </div>

      <div className="detail-grid">
        <section className="detail-card">
          <h2>Ingredients</h2>
          <ul className="ingredient-list">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={`${ingredient}-${index}`}>{ingredient}</li>
            ))}
          </ul>
        </section>

        <section className="detail-card">
          <h2>Method</h2>
          <ol className="step-list">
            {recipe.steps.map((step, index) => (
              <li key={`${step}-${index}`}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
