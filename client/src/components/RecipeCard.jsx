import { Link } from 'react-router-dom';

const CUISINES = ['Persian', 'Chinese', 'Japanese'];

export default function RecipeCard({ recipe, match }) {
  const cuisine = recipe.tags.find((tag) => CUISINES.includes(tag)) || 'Other';
  const cuisineClass = `cuisine-${cuisine.toLowerCase()}`;

  return (
    <article className={`recipe-card ${cuisineClass}`}>
      <div className="card-top">
        <span className="cuisine-label">{cuisine}</span>
        {match && <span className="match-label">{match.coverage}% match</span>}
      </div>

      <h3>
        <Link to={`/recipes/${recipe._id}`}>{recipe.title}</Link>
      </h3>

      <p className="card-meta">
        {recipe.ingredients.length} ingredients - {recipe.steps.length} steps
      </p>

      <div className="tag-row">
        {recipe.tags.slice(0, 4).map((tag) => (
          <span className="chip" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      {match && (
        <div className="match-detail">
          <span>Use: {match.matched.join(', ')}</span>
          {match.missing.length > 0 && <span>Missing: {match.missing.join(', ')}</span>}
        </div>
      )}

      <Link className="card-link" to={`/recipes/${recipe._id}`}>
        View recipe
      </Link>
    </article>
  );
}
