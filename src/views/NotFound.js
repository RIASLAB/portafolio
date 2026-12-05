import { Link, useLocation } from 'react-router';
import { FaHome, FaSearch } from 'react-icons/fa';

// Página de error personalizada: se muestra cuando la ruta no existe (Route path="*").
function NotFound() {
  const { pathname } = useLocation();

  return (
    <section className="section container not-found">
      <span className="not-found__code gradient-text">404</span>
      <h1>Página no encontrada</h1>
      <p className="muted">
        La ruta <code>{pathname}</code> no existe en el portafolio.
      </p>
      <div className="hero__cta not-found__actions">
        <Link to="/" className="btn btn--lg">
          <FaHome size={14} /> Ir al inicio
        </Link>
        <Link to="/proyectos" className="btn btn--lg btn--ghost">
          <FaSearch size={14} /> Ver proyectos
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
