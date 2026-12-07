import { useState } from 'react';

function splitLines(value) {
  return String(value || '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitComma(value) {
  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function RecipeForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState({
    title: initial?.title || '',
    ingredients: (initial?.ingredients || []).join('\n'),
    steps: (initial?.steps || []).join('\n'),
    tags: (initial?.tags || []).join(', ')
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const payload = {
      title: form.title.trim(),
      ingredients: splitLines(form.ingredients),
      steps: splitLines(form.steps),
      tags: splitComma(form.tags)
    };

    if (!payload.title) {
      setError('Title is required.');
      return;
    }
    if (!payload.ingredients.length) {
      setError('Add at least one ingredient.');
      return;
    }
    if (!payload.steps.length) {
      setError('Add at least one step.');
      return;
    }

    setSaving(true);
    try {
      await onSubmit(payload);
    } catch (submitError) {
      setError(submitError.message);
      setSaving(false);
    }
  }

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="recipe-title">Recipe title</label>
        <input
          id="recipe-title"
          type="text"
          value={form.title}
          onChange={(event) => update('title', event.target.value)}
          placeholder="Kung Pao Chicken"
          required
        />
      </div>

      <div className="field-grid">
        <div className="field">
          <label htmlFor="recipe-ingredients">Ingredients</label>
          <textarea
            id="recipe-ingredients"
            rows="10"
            value={form.ingredients}
            onChange={(event) => update('ingredients', event.target.value)}
            placeholder={'chicken breast\nsoy sauce\ngarlic'}
            required
          />
          <span className="form-hint">One ingredient per line.</span>
        </div>

        <div className="field">
          <label htmlFor="recipe-steps">Steps</label>
          <textarea
            id="recipe-steps"
            rows="10"
            value={form.steps}
            onChange={(event) => update('steps', event.target.value)}
            placeholder={'Cut the chicken into cubes.\nSear until browned.'}
            required
          />
          <span className="form-hint">One step per line.</span>
        </div>
      </div>

      <div className="field">
        <label htmlFor="recipe-tags">Tags</label>
        <input
          id="recipe-tags"
          type="text"
          value={form.tags}
          onChange={(event) => update('tags', event.target.value)}
          placeholder="Chinese, Main, Spicy"
        />
        <span className="form-hint">Separate tags with commas.</span>
      </div>

      {error && <div className="error-box">{error}</div>}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
