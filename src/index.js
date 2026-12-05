import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import App from './App';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

// BrowserRouter envuelve la app para poder usar rutas (Routes, Route, NavLink, useParams...).
root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
