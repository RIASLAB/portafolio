import { useContext, useReducer } from 'react';
import { useNavigate, useParams } from 'react-router';
import { PortfolioContext } from '../context/PortfolioContext';
import { CATEGORIAS } from '../data/projects';
import { PROYECTOS_POR_PAGINA } from '../config';
import { filtrarProyectos, hayFiltros, paginar, totalPaginas } from '../utils/funciones';
import { proyectosReducer, ESTADO_INICIAL_PROYECTOS } from '../reducers/proyectosReducer';
import PageTitle from '../components/PageTitle';
import ProjectFilters from '../components/ProjectFilters';
import ProjectCard from '../components/ProjectCard';
import ProjectSidebar from '../components/ProjectSidebar';
import Pagination from '../components/Pagination';

// Vista de proyectos: filtros + lista paginada + sidebar de detalle.
//
// - useReducer: maneja juntos los filtros y la página actual.
// - Ruta dinámica /proyectos/:id (React Router): el proyecto seleccionado
//   se lee de la URL con useParams, así el detalle se puede compartir con un enlace.
function Projects() {
  const { projects, loading, error } = useContext(PortfolioContext);
  const [state, dispatch] = useReducer(proyectosReducer, ESTADO_INICIAL_PROYECTOS);
  const { id } = useParams();
  const navigate = useNavigate();

  // Proyecto abierto en el sidebar según la URL (o null si no hay :id).
  const seleccionado = id ? projects.find((proyecto) => String(proyecto.id) === id) || null : null;

  // 1. Filtrar → 2. Paginar (10 por página).
  const filtrados = filtrarProyectos(projects, state.filtros);
  const total = totalPaginas(filtrados.length, PROYECTOS_POR_PAGINA);
  const visibles = paginar(filtrados, state.pagina, PROYECTOS_POR_PAGINA);

  function handleFiltrar(nuevosFiltros) {
    dispatch({ type: 'filtrar', filtros: nuevosFiltros });
  }

  function handleLimpiar() {
    dispatch({ type: 'limpiar_filtros' });
  }

  function handleCambiarPagina(numero) {
    dispatch({ type: 'cambiar_pagina', pagina: numero });
    window.scrollTo(0, 0);
  }

  // Abrir el detalle = ir a la ruta dinámica del proyecto.
  function handleSeleccionar(proyecto) {
    navigate('/proyectos/' + proyecto.id);
  }

  // Cerrar el detalle = volver a /proyectos.
  function handleCerrarDetalle() {
    navigate('/proyectos');
  }

  return (
    <section className="section container">
      <PageTitle
        eyebrow="Portafolio"
        title="Proyectos"
        subtitle="Soluciones de escritorio, web, datos e IA. Selecciona un proyecto para ver todos sus detalles."
      />

      <ProjectFilters categorias={CATEGORIAS} onFilter={handleFiltrar} onClear={handleLimpiar} />

      {/* Renderizado condicional según el estado de la carga */}
      {loading && <p className="empty-state">Cargando proyectos…</p>}

      {error && <p className="alert alert--error">{error}</p>}

      {/* La URL tiene un id que no existe */}
      {!loading && id && seleccionado === null && (
        <p className="alert alert--error">No existe un proyecto con el id #{id}.</p>
      )}

      {!loading && !error && (
        <>
          <p className="muted small projects__count">
            Mostrando {visibles.length} de {filtrados.length} proyectos
            {hayFiltros(state.filtros) && ' (filtrados)'} · Página {state.pagina} de {total}
          </p>

          {visibles.length === 0 ? (
            <div className="card empty-state">
              <p>No hay proyectos que coincidan con los filtros.</p>
              <button type="button" className="btn btn--ghost" onClick={handleLimpiar}>
                Limpiar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid--3">
              {visibles.map((proyecto) => (
                <ProjectCard
                  key={proyecto.id}
                  project={proyecto}
                  onSelect={handleSeleccionar}
                  selected={seleccionado !== null && seleccionado.id === proyecto.id}
                />
              ))}
            </div>
          )}

          <Pagination page={state.pagina} totalPages={total} onChange={handleCambiarPagina} />
        </>
      )}

      <ProjectSidebar project={seleccionado} onClose={handleCerrarDetalle} />
    </section>
  );
}

export default Projects;
