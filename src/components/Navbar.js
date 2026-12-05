import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { FaBars, FaTimes } from 'react-icons/fa';
import { VISTAS } from '../config';
import { iniciales } from '../utils/funciones';

// Header con logo y navbar. En celular se convierte en menú desplegable.
// Props: nombre → se usa para las iniciales del logo.
//
// NavLink (React Router) sabe si su ruta es la actual y entrega "isActive"
// para resaltar la opción del menú en la que está el usuario.
function Navbar(props) {
  const [abierto, setAbierto] = useState(false);

  function handleToggle() {
    setAbierto(!abierto);
  }

  function cerrarMenu() {
    setAbierto(false); // cierra el menú del celular al elegir una opción
  }

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo" onClick={cerrarMenu}>
          <span className="logo__badge">{iniciales(props.nombre)}</span>
          <span>Portafolio</span>
        </Link>

        <button type="button" className="nav-toggle" onClick={handleToggle} aria-label="Menú">
          {abierto ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={abierto ? 'nav nav--open' : 'nav'}>
          {VISTAS.map((item) => (
            <NavLink
              key={item.id}
              to={item.ruta}
              end={item.ruta === '/'}
              className={({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')}
              onClick={cerrarMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
