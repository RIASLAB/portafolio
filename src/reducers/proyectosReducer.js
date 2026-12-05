import { FILTROS_INICIALES } from '../utils/funciones';

// ─────────────────────────────────────────────────────────────
// useReducer de la vista de proyectos.
//
// El filtro y la página cambian juntos (al filtrar se vuelve a la página 1),
// por eso se manejan en un solo estado con una función reductora
// en lugar de varios useState sueltos.
//
// Uso:  const [state, dispatch] = useReducer(proyectosReducer, ESTADO_INICIAL_PROYECTOS);
//       dispatch({ type: 'filtrar', filtros: { ... } });
// ─────────────────────────────────────────────────────────────

export const ESTADO_INICIAL_PROYECTOS = {
  filtros: FILTROS_INICIALES,
  pagina: 1,
};

export function proyectosReducer(state, action) {
  switch (action.type) {
    case 'filtrar': {
      return {
        filtros: action.filtros,
        pagina: 1, // al filtrar se vuelve a la página 1
      };
    }
    case 'limpiar_filtros': {
      return ESTADO_INICIAL_PROYECTOS;
    }
    case 'cambiar_pagina': {
      return {
        ...state,
        pagina: action.pagina,
      };
    }
    default: {
      return state;
    }
  }
}
