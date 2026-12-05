import { createContext, useEffect, useReducer, useState } from 'react';
import { fetchProjects } from '../services/projectService';
import { STORAGE_CHAT, STORAGE_CONTACTOS } from '../config';
import { chatReducer, cargarHistorial } from '../reducers/chatReducer';

// ─────────────────────────────────────────────────────────────
// Gestión de estado global con useContext.
//
// Evita pasar props de componente en componente ("prop drilling").
// Comparte con todas las vistas:
//   - projects, loading, error  → proyectos cargados con fetch
//   - chatHistory               → historial del chat (useReducer + localStorage)
//   - contactos                 → envíos del formulario (se guarda en localStorage)
//
// Uso en cualquier componente:
//   const { projects, loading } = useContext(PortfolioContext);
//
// La navegación entre vistas la hace React Router (ver index.js y App.js).
// ─────────────────────────────────────────────────────────────

export const PortfolioContext = createContext(null);

// Lee un valor guardado en localStorage (o devuelve el valor inicial).
function leerGuardado(clave, valorInicial) {
  try {
    const guardado = localStorage.getItem(clave);
    return guardado !== null ? JSON.parse(guardado) : valorInicial;
  } catch (error) {
    return valorInicial;
  }
}

function nuevoId() {
  return Date.now() + '-' + Math.random().toString(36).slice(2, 8);
}

export function PortfolioProvider(props) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Historial del chat con useReducer. El tercer argumento (init) lee lo guardado
  // en localStorage, así el historial sobrevive a una recarga.
  const [chatHistory, dispatchChat] = useReducer(chatReducer, STORAGE_CHAT, cargarHistorial);
  // Los contactos se leen igual de localStorage (valor inicial con función).
  const [contactos, setContactos] = useState(() => leerGuardado(STORAGE_CONTACTOS, []));

  // ── Carga de información con useEffect ──
  // Dependencias [] → se ejecuta una sola vez, cuando el componente se monta.
  useEffect(() => {
    let activo = true; // evita actualizar el estado si el componente ya se desmontó

    fetchProjects()
      .then((data) => {
        if (activo) setProjects(data);
      })
      .catch((err) => {
        if (activo) setError(err.message);
      })
      .finally(() => {
        if (activo) setLoading(false);
      });

    // Función de limpieza (ciclo de vida: desmontaje).
    return () => {
      activo = false;
    };
  }, []);

  // ── Guardar en localStorage cada vez que cambian (ciclo de vida: actualización) ──
  useEffect(() => {
    localStorage.setItem(STORAGE_CHAT, JSON.stringify(chatHistory));
  }, [chatHistory]);

  useEffect(() => {
    localStorage.setItem(STORAGE_CONTACTOS, JSON.stringify(contactos));
  }, [contactos]);

  function addChatMessage(mensaje) {
    const nuevo = { ...mensaje, id: nuevoId(), fecha: new Date().toISOString() };
    dispatchChat({ type: 'agregar_mensaje', mensaje: nuevo });
  }

  function clearChat() {
    dispatchChat({ type: 'borrar_historial' });
  }

  function addContacto(datos) {
    const nuevo = { ...datos, id: nuevoId(), fecha: new Date().toISOString() };
    setContactos((anterior) => [...anterior, nuevo]);
  }

  const value = {
    projects,
    loading,
    error,
    chatHistory,
    addChatMessage,
    clearChat,
    contactos,
    addContacto,
  };

  return <PortfolioContext.Provider value={value}>{props.children}</PortfolioContext.Provider>;
}
