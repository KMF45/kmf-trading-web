import { Link } from 'react-router-dom';

// Shared page opening. CSS-only entrance, so the headline is never held back by scripts.
const PageHero = ({ crumbs = [], title, sub, color = '#03A9F4', art, children, className = '' }) => (
  <header className={`px-hero print:hidden ${art ? 'has-art' : ''} ${className}`} style={{ '--glow': color }}>
    <div className="px-wrap px-hero-grid">
      <div className="px-hero-text">
        {crumbs.length > 0 && (
          <nav className="px-crumbs" aria-label="Breadcrumb">
            {crumbs.map((c) => <Link key={c.to} to={c.to}>{c.label}</Link>)}
          </nav>
        )}
        <h1 className="px-h1">{title}</h1>
        {sub && <div className="px-sub">{sub}</div>}
        {children}
      </div>
      {art && <div className="px-hero-art">{art}</div>}
    </div>
  </header>
);

export default PageHero;
