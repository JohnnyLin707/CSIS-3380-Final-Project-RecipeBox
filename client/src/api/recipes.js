const BASE = '/api/recipes';

async function request(path, options = {}) {
  const response = await fetch(`${BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    let message = 'Request failed.';
    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      message = `Request failed with status ${response.status}.`;
    }
    throw new Error(message);
  }

  return response.status === 204 ? null : response.json();
}

export const getRecipes = () => request('');
export const getRecipe = (id) => request(`/${id}`);
export const createRecipe = (payload) =>
  request('', { method: 'POST', body: JSON.stringify(payload) });
export const updateRecipe = (id, payload) =>
  request(`/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteRecipe = (id) => request(`/${id}`, { method: 'DELETE' });
export const matchRecipes = (ingredients) =>
  request('/match', { method: 'POST', body: JSON.stringify({ ingredients }) });
