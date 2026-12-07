import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">RB</span>
          <span>RecipeBox</span>
        </Link>
        <nav className="header-nav">
          <NavLink to="/" end>All Recipes</NavLink>
          <NavLink to="/recipes/new">Add Recipe</NavLink>
        </nav>
      </div>
      <div className="header-subtitle">
        Persian, Chinese, and Japanese recipes in one simple collection.
      </div>
    </header>
  );
}
