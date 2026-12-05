import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import './styles.css';

import { PortfolioProvider } from './context/PortfolioContext';
import { equipo, integrantes } from './data/profile';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './views/Home';
import Projects from './views/Projects';
import Stack from './views/Stack';
import Contact from './views/Contact';
import ValueProposition from './views/ValueProposition';
import NotFound from './views/NotFound';

// Cada vez que cambia la ruta, sube al inicio de la página.
function SubirAlCambiarRuta() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Componente raíz.
//  - El Provider (useContext) comparte el estado global con todas las vistas.
//  - Routes / Route (React Router) decide qué vista mostrar según la URL.
export default function App() {
  return (
    <PortfolioProvider>
      <SubirAlCambiarRuta />
      <Navbar nombre="Jhon Luis" />
      <main>
        <Routes>
          <Route index element={<Home />} />

          {/* Rutas anidadas: /proyectos y la ruta dinámica /proyectos/:id (abre el detalle) */}
          <Route path="proyectos">
            <Route index element={<Projects />} />
            <Route path=":id" element={<Projects />} />
          </Route>

          <Route path="stack" element={<Stack />} />
          <Route path="contacto" element={<Contact />} />
          <Route path="propuesta" element={<ValueProposition />} />

          {/* Cualquier otra ruta: página de error personalizada */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer equipo={equipo} integrantes={integrantes} />
    </PortfolioProvider>
  );
}
