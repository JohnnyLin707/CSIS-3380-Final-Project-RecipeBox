import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="empty-box not-found">
      <h1>Page not found</h1>
      <p>This page is not in the RecipeBox.</p>
      <Link className="btn btn-primary" to="/">
        Back to recipes
      </Link>
    </section>
  );
}
