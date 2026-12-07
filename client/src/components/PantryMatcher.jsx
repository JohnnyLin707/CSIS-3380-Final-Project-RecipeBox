import { useState } from 'react';

export default function PantryMatcher({ onSearch, onClear, activeQuery, loading }) {
  const [value, setValue] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!value.trim()) return;
    onSearch(value);
  }

  return (
    <section className="pantry-panel" aria-labelledby="pantry-title">
      <div className="pantry-copy">
        <span className="feature-badge">Interesting Feature</span>
        <h2 id="pantry-title">Cook with what you have</h2>
        <p>
          Enter a few ingredients, separated by commas. RecipeBox ranks every dish by how
          much of your list it already uses.
        </p>
        {activeQuery && (
          <button type="button" className="text-button" onClick={onClear}>
            Clear pantry results
          </button>
        )}
      </div>

      <form className="pantry-form" onSubmit={handleSubmit}>
        <label htmlFor="pantry-input">Ingredients on hand</label>
        <input
          id="pantry-input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="egg, cheese, tomato"
          autoComplete="off"
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Matching...' : 'Find recipes'}
        </button>
        <span className="form-hint">Try: chicken, soy sauce, garlic</span>
      </form>
    </section>
  );
}
