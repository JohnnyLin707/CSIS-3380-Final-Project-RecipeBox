import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createRecipe, getRecipe, updateRecipe } from '../api/recipes.js';
import RecipeForm from '../components/RecipeForm.jsx';

export default function RecipeFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(isEdit);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return undefined;

    let active = true;
    getRecipe(id)
      .then((data) => {
        if (active) {
          setInitial(data);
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
  }, [id, isEdit]);

  async function handleSubmit(payload) {
    if (isEdit) {
      await updateRecipe(id, payload);
      navigate(`/recipes/${id}`);
      return;
    }

    const created = await createRecipe(payload);
    navigate(`/recipes/${created._id}`);
  }

  if (loading) return <div className="loading">Loading recipe...</div>;
  if (error) return <div className="error-box">{error}</div>;

  return (
    <section className="form-page">
      <span className="eyebrow">{isEdit ? 'Edit the collection' : 'Grow the collection'}</span>
      <h1>{isEdit ? 'Edit recipe' : 'Add a new recipe'}</h1>
      <p className="form-intro">
        Keep the data simple: one title, plain text ingredients, plain text steps, and a few
        tags. No image upload is needed.
      </p>
      <RecipeForm
        initial={initial}
        onSubmit={handleSubmit}
        submitLabel={isEdit ? 'Save changes' : 'Create recipe'}
      />
    </section>
  );
}
