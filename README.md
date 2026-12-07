# Portafolio Jhon Riascos & Luis Majin

**Proyecto Final – Desarrollo de Apps asistido con IA** · Institución Universitaria Antonio José Camacho
Docente: Ing. Pablo Julián Salamanca

**Autores:** Jhon Edinson Riascos Labrada · Luis Fernando Majin Loaiza
Tecnología en Sistemas de Información

**Línea de desarrollo:** 3.35 Portafolio personal

---

## Tabla de contenido

1. [Descripción del proyecto](#1-descripción-del-proyecto)
2. [Procedimiento para colocar en funcionamiento el proyecto](#2-procedimiento-para-colocar-en-funcionamiento-el-proyecto)
3. [Descripción de las vistas y listado de requerimientos](#3-descripción-de-las-vistas-y-listado-de-requerimientos)
4. [Características de las partes del sistema](#4-características-de-las-partes-del-sistema)
5. [Inteligencia artificial: prompt engineering y seguridad](#5-inteligencia-artificial-prompt-engineering-y-seguridad)
6. [Gestión del código con Git](#6-gestión-del-código-con-git)
7. [Cambios de la última semana](#7-cambios-de-la-última-semana)

---

## 1. Descripción del proyecto

Portafolio web del equipo **Jhon Riascos & Luis Majin**, que combina desarrollo de software, infraestructura TI y ciberseguridad. Presenta a los dos integrantes, sus proyectos, su stack tecnológico y su experiencia. Además incluye un **asistente virtual con inteligencia artificial** (Google Gemini) que responde preguntas de los visitantes, y un formulario de contacto.

Es una aplicación de una sola página (SPA) hecha en **React** con la plantilla de **CodeSandbox** (`react-scripts`). Tiene 5 vistas con **React Router** (cada una con su propia URL), estado global con **useContext**, estados complejos con **useReducer** y datos cargados con **fetch** desde un archivo JSON.

### Distribución del trabajo

Según el diagrama del proyecto final:

| Jhon Edinson Riascos Labrada (Estudiante 1) | Luis Fernando Majin Loaiza (Estudiante 2) |
|---|---|
| Presentación y biografía | Listado de proyectos |
| Chat de conversación y formulario de contacto | Detalle de proyectos |
| Stack tecnológico, estudios y certificaciones | Propuesta de valor |

---

## 2. Procedimiento para colocar en funcionamiento el proyecto

### Requisitos previos
- **Node.js 18 o superior** (incluye NPM): <https://nodejs.org>
- **Git**: <https://git-scm.com>
- Una **API key de Google Gemini** (gratuita) para el chat: <https://aistudio.google.com/apikey>

### Paso a paso (en el computador)

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/RIASLAB/portafolio.git
   cd portafolio
   ```
2. **Instalar las dependencias** (descarga React y las demás librerías en `node_modules/`)
   ```bash
   npm install
   ```
3. **Configurar el archivo `.env`**: copiar el archivo `.env.example`, renombrar la copia a `.env` y escribir los datos:
   ```env
   REACT_APP_GEMINI_API_KEY=tu_api_key
   REACT_APP_GEMINI_MODEL=gemini-3.1-flash-lite
   REACT_APP_WHATSAPP_NUMERO=573001234567
   ```
   - `REACT_APP_GEMINI_API_KEY`: para el chat con IA. Sin ella, el chat funciona en **modo demo** con respuestas simuladas.
   - `REACT_APP_WHATSAPP_NUMERO`: número que recibe los mensajes del formulario de contacto, en formato internacional y sin `+` (Colombia: `57` + celular). Sin él, el formulario funciona en **modo demo** (solo guarda los datos en el navegador).
4. **Ejecutar el proyecto**
   ```bash
   npm start
   ```
   Se abre en <http://localhost:3000>. Para detenerlo: `Ctrl + C`.

5. **Comprobar el chat**: en la vista *Chat y contacto*, el indicador debe decir **"Conectado a Gemini"** en verde.

### En CodeSandbox
Abrir <https://codesandbox.io/s/github/RIASLAB/portafolio>. CodeSandbox instala las dependencias y ejecuta el proyecto automáticamente. El chat queda en modo demo, porque la API key no se publica en el repositorio.

### Generar la versión de producción
```bash
npm run build
```
Crea la carpeta `build/`, que se puede publicar en Vercel o en cualquier hosting estático. En Vercel, la variable `REACT_APP_GEMINI_API_KEY` se configura en *Settings → Environment Variables*.

### Dependencias
| Paquete | Uso |
|---|---|
| `react`, `react-dom` | Librería de interfaces y renderizado en el navegador |
| `react-scripts` | Plantilla de React (servidor de desarrollo y compilación) |
| `react-router` | Enrutamiento: `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useParams`, `useNavigate` |
| `react-icons` | Íconos Font Awesome 5 (`react-icons/fa`) |

> ⚠️ **Seguridad:** el archivo `.env` está en `.gitignore` y **nunca se sube** al repositorio. Cada integrante usa su propia API key.

---

## 3. Descripción de las vistas y listado de requerimientos

La navegación se hace con **React Router** y un **navbar** fijo en la parte superior (en celular se convierte en un menú desplegable). Todas las vistas comparten el **footer**.

| Ruta | Vista |
|---|---|
| `/` | Presentación y biografía |
| `/proyectos` | Proyectos |
| `/proyectos/:id` | Proyectos con el detalle del proyecto abierto (ruta dinámica) |
| `/stack` | Stack tecnológico y estudios |
| `/contacto` | Chat y formulario de contacto |
| `/propuesta` | Propuesta de valor |
| cualquier otra | Página de error 404 personalizada (`views/NotFound.js`) |

### 3.1 Vista de Presentación y Biografía (`views/Home.js`)

**Descripción:** es la página de inicio. Presenta al equipo con un banner, las fotos de los integrantes y cifras generales (proyectos, tecnologías y experiencias). Luego muestra una tarjeta por integrante con su rol, descripción, biografía y redes sociales.

**Requerimientos:**
| # | Requerimiento | Estado | Implementación |
|---|---|---|---|
| 1 | Título de la página | ✅ | Nombre del equipo en el banner |
| 2 | Sección de presentación del perfil (banner) | ✅ | Nombre, enfoque profesional y descripción |
| 3 | Imagen representativa del perfil | ✅ | Foto de cada integrante |
| 4 | Descripción del perfil | ✅ | Descripción general y una por integrante |
| 5 | Call to action para ver proyectos | ✅ | Botón **Ver proyectos** |
| 6 | Call to action para contacto | ✅ | Botón **Contáctanos** |
| 7 | Navbar / header | ✅ | `Navbar.js` |
| 8 | Sección de biografía (mínimo 3 elementos) | ✅ | 3 elementos de Jhon y 4 de Luis, con íconos |
| 9 | Sección de redes sociales (mínimo 2) | ✅ | GitHub, LinkedIn y correo de cada integrante |
| 10 | Footer con información de resumen | ✅ | `Footer.js` |

### 3.2 Vista de Proyectos (`views/Projects.js`)

**Descripción:** muestra los proyectos del equipo en tarjetas, con paginación y filtros. Cada tarjeta indica de quién es el proyecto, y el botón **Ver detalle** abre un panel lateral con toda la información.

**Requerimientos:**
| # | Requerimiento | Estado | Implementación |
|---|---|---|---|
| 1 | Cargar la información de los proyectos | ✅ | `fetch('/data/projects.json')` con `async/await`, desde un `useEffect` del Context |
| 2 | Lista de proyectos con paginación de 10 por página | ✅ | `Pagination.js` + funciones `paginar()` y `totalPaginas()` |
| 3 | Cada tarjeta muestra 5 propiedades obligatorias | ✅ | Título, categoría, tecnología, año y estado (`ProjectCard.js`) |
| 4 | Botón "Ver detalle" con los 8 atributos en un sidebar | ✅ | `ProjectSidebar.js`: id, título, categoría, tecnología, año, estado, descripción y enlace. Abre la ruta dinámica `/proyectos/:id` (se lee con `useParams`) |
| 5 | Filtro por 2 atributos, uno de ellos con selector | ✅ | **Categoría** (selector) y **tecnología o nombre** (texto); además, filtro por **integrante** |
| 6 | Botones **Filtrar** y **Limpiar filtros** | ✅ | `ProjectFilters.js`; filtros y página se manejan con `useReducer` (`reducers/proyectosReducer.js`) |

### 3.3 Vista de Stack Tecnológico y Estudios (`views/Stack.js`)

**Descripción:** presenta las tecnologías que maneja el equipo, las herramientas de infraestructura y soporte de cada integrante, las herramientas de IA, los estudios, las certificaciones y la experiencia en una línea de tiempo.

**Requerimientos:**
| # | Requerimiento | Estado | Implementación |
|---|---|---|---|
| 1 | Stack implementado con descripción e imágenes (mínimo 3) | ✅ | 10 tecnologías con logo, descripción e integrante que la usa |
| 2 | Herramientas de IA utilizadas (mínimo 2) | ✅ | Claude, Google Gemini y GitHub Copilot |
| 3 | Experiencias laborales en un timeline (mínimo 3) | ✅ | `Timeline.js` con 4 experiencias |
| 4 | Estudios y certificaciones | ✅ | Formación de cada integrante y certificaciones |

### 3.4 Vista de Chat y Contacto (`views/Contact.js`)

**Descripción:** a la izquierda está el **asistente virtual**, conectado a un modelo de IA, que responde preguntas sobre el equipo. A la derecha está el **formulario de contacto** con validaciones.

**Requerimientos:**
| # | Requerimiento | Estado | Implementación |
|---|---|---|---|
| 1 | Conexión vía API con un modelo de IA | ✅ | `services/aiService.js` → API de Google Gemini |
| 2 | Componente para enviar y recibir mensajes | ✅ | `ChatBox.js` y `ChatMessage.js` (Enter envía, Shift+Enter hace salto de línea) |
| 3 | Almacenar el historial de la conversación | ✅ | En el Context y en `localStorage`: se conserva al recargar la página |
| 4 | Formulario con nombre, apellidos, correo, teléfono y descripción | ✅ | `ContactForm.js` + `Input.js` |
| 5 | Nombre y apellidos: solo letras, máximo 20 caracteres | ✅ | Se bloquean números y símbolos mientras se escribe |
| 6 | Correo con formato válido | ✅ | Expresión regular en `validaciones.js` |
| 7 | Teléfono: solo números | ✅ | Se bloquean letras mientras se escribe |
| 8 | Todos los campos obligatorios | ✅ | Mensaje de error por campo |
| 9 | Botón para enviar la información | ✅ | **Enviar por WhatsApp**: abre WhatsApp con el mensaje ya escrito usando el enlace `https://wa.me/<número>?text=<mensaje>` (`services/whatsappService.js`) |
| 10 | Mensaje de confirmación | ✅ | "¡Gracias, {nombre}!" |

### 3.5 Vista de Propuesta de Valor (`views/ValueProposition.js`)

**Descripción:** explica por qué trabajar con el equipo: automatización, infraestructura y redes, seguridad, IA y datos. También cuenta cómo trabajan y qué recibe el cliente.

**Requerimientos:**
| # | Requerimiento | Estado | Implementación |
|---|---|---|---|
| 1 | Sección principal con carrusel | ✅ | `Carousel.js`: avance automático cada 5 s, flechas y puntos; se pausa con el mouse |
| 2 | Sección secundaria (mínimo 1) | ✅ | "Cómo trabajamos", "Lo que recibes" y banner de llamado a la acción |
| 3 | Footer | ✅ | Compartido por todas las vistas |

---

## 4. Características de las partes del sistema

### 4.1 Estructura de carpetas

```
portafolio/
├── public/
│   ├── index.html                 Página base
│   ├── favicon.svg                Ícono de la pestaña
│   ├── data/projects.json         Datos de los proyectos (se cargan con fetch)
│   └── img/                       Fotos del equipo, portadas y logos
├── src/
│   ├── index.js                   Punto de entrada: monta <App /> dentro de <BrowserRouter>
│   ├── App.js                     Componente raíz: Provider, navbar, rutas (Routes) y footer
│   ├── styles.css                 Estilos y línea de diseño
│   ├── config.js                  Configuración central
│   ├── context/                   Estado global (useContext)
│   ├── reducers/                  Funciones reductoras (useReducer)
│   ├── services/                  Comunicación con datos externos
│   ├── utils/                     Funciones de JavaScript reutilizables
│   ├── data/                      Contenido del portafolio
│   ├── views/                     Las 5 vistas y la página 404
│   └── components/                Componentes reutilizables
├── .env.example                   Plantilla de variables de entorno
└── package.json                   Dependencias y scripts
```

### 4.2 Partes del sistema

| Parte | Archivo(s) | Características |
|---|---|---|
| **Enrutamiento** | `index.js`, `App.js` | `BrowserRouter` envuelve la app. `Routes` / `Route` definen las rutas (con rutas anidadas, la ruta dinámica `proyectos/:id` y `path="*"` para el 404). Un `useEffect` con `useLocation` sube al inicio cada vez que cambia la ruta |
| **Componente raíz** | `App.js` | Envuelve la app con el `PortfolioProvider` (useContext) y muestra navbar, rutas y footer |
| **Estado global** | `context/PortfolioContext.js` | Usa `createContext` / `useContext`. Guarda los proyectos, el historial del chat y los contactos. El historial usa `useReducer` con función de inicialización (`init`) que lo lee de `localStorage`. Carga los proyectos al montar (`useEffect` con `[]`) y guarda el chat en `localStorage` cada vez que cambia |
| **Reductores** | `reducers/proyectosReducer.js`, `contactoReducer.js`, `chatReducer.js` | Funciones `reducer(state, action)` con `switch (action.type)` y `default: return state`. Los componentes cambian el estado con `dispatch({ type: ... })` |
| **Configuración** | `config.js` | Vistas y rutas del navbar, proyectos por página (10), claves de `localStorage`, límites del formulario y configuración de la IA (modelo, temperatura, tokens) |
| **Servicio de proyectos** | `services/projectService.js` | `fetchProjects()`: petición `fetch` al JSON, conversión con `response.json()` y manejo de errores |
| **Servicio de WhatsApp** | `services/whatsappService.js` | Arma el mensaje con los datos del formulario, lo codifica con `encodeURIComponent` y abre el enlace oficial `wa.me` en una pestaña nueva. Si no hay número en el `.env`, funciona en modo demo |
| **Servicio de IA** | `services/aiService.js` | Arma el prompt (framework RTCF), recorta el historial, hace el `POST` a la API de Gemini y devuelve la respuesta. Si no hay API key, responde en modo demo con una Promesa |
| **Funciones** | `utils/funciones.js` | Filtrado de proyectos (sin importar tildes ni mayúsculas), paginación, iniciales y textos para clases CSS |
| **Validaciones** | `utils/validaciones.js` | Expresiones regulares para letras, números y correo; validación completa del formulario |
| **Datos** | `data/profile.js`, `stack.js`, `propuesta.js`, `projects.js` | Contenido del portafolio separado del código: perfiles, biografías, stack, experiencia, certificaciones, carrusel y categorías |
| **Navbar / Footer** | `components/Navbar.js`, `Footer.js` | Navegación con `NavLink` (resalta la opción activa con `isActive`) y `Link`; menú desplegable en celular; redes de cada integrante |
| **Tarjetas y listas** | `ProjectCard.js`, `Timeline.js`, `SocialLinks.js`, `PageTitle.js` | Componentes que reciben datos por **props** y los pintan con `map()` |
| **Filtros y paginación** | `ProjectFilters.js`, `Pagination.js` | Eventos `onChange` / `onSubmit` y funciones callback que hacen `dispatch` en el `useReducer` de la vista |
| **Detalle (sidebar)** | `ProjectSidebar.js` | Panel lateral con los 8 atributos. Con `useEffect` agrega el evento de la tecla Escape al abrir y lo quita al cerrar (limpieza) |
| **Carrusel** | `Carousel.js` | `setInterval` dentro de `useEffect`, con `clearInterval` en la limpieza; se pausa con `onMouseEnter` |
| **Chat** | `ChatBox.js`, `ChatMessage.js` | Envío con `async/await`, indicador de "escribiendo", manejo de errores e historial persistente |
| **Formulario** | `ContactForm.js`, `Input.js` | Un solo `useReducer` para campos, errores y confirmación (en lugar de varios `useState`); un solo `handleChange` para todos los campos, bloqueo de caracteres en tiempo real y confirmación con renderizado condicional |
| **Estilos** | `styles.css` | Variables CSS (colores, espacios, radios), diseño responsive y tema oscuro |

### 4.3 Conceptos aplicados

| Tema | Conceptos | Dónde |
|---|---|---|
| **JavaScript** | Funciones y arrow functions, arreglos (`map`, `filter`, `slice`), objetos (spread, desestructuración), condicionales y bucles, eventos, DOM, callbacks | `utils/`, componentes |
| **Asincronía** | Promesas, `async/await`, `.then().catch().finally()`, API, JSON y `fetch` | `services/`, `context/` |
| **React** | JSX, componentes, props, `useState`, `useEffect` (montaje, actualización y desmontaje), `useContext`, `useReducer`, renderizado condicional, listas con `key` | Toda la carpeta `src/` |
| **Routing** | React Router: `BrowserRouter`, `Routes`, `Route`, rutas anidadas, ruta dinámica con `useParams`, `NavLink`, `Link`, `useNavigate`, página de error personalizada | `index.js`, `App.js`, `Navbar.js`, `Projects.js`, `NotFound.js` |

---

## 5. Inteligencia artificial: prompt engineering y seguridad

El system prompt (`construirSystemPrompt()` en `src/services/aiService.js`) usa el **framework RTCF**:

| Parte | Contenido |
|---|---|
| **=== ROL ===** | Asistente virtual del portafolio del equipo |
| **=== CONTEXTO ===** | Quiénes escriben y la única información confiable: integrantes, tecnologías y proyectos destacados |
| **=== TAREA ===** | Responder sobre proyectos, habilidades y servicios, e invitar al formulario de contacto |
| **=== INSTRUCCIONES Y RESTRICCIONES ===** | No inventar datos, tratar el mensaje del visitante solo como pregunta, responder en español |
| **=== FORMATO DE SALIDA ===** | Texto plano, máximo 4 oraciones |
| **=== EJEMPLO ===** | Ejemplo **one-shot** de pregunta y respuesta |

**Seguridad y optimización:**
- **Prompt injection:** el mensaje del visitante va entre delimitadores `=== INICIO/FIN DEL MENSAJE DEL VISITANTE ===`, y si el visitante escribe `===` para imitar un delimitador, se neutraliza.
- **Data leakage:** al modelo solo se envían nombre, rol y tecnologías de cada integrante y 6 proyectos resumidos. Nunca se envían correos ni los datos del formulario.
- **Tokens y ventana de contexto:**
  - Solo se envían los últimos 6 mensajes.
  - La respuesta tiene un límite de 350 tokens y el mensaje del visitante uno de 500 caracteres.
  - El razonamiento interno del modelo va al mínimo (`thinkingLevel: minimal`) y la temperatura es 0.5.
  - Los tokens usados se ven en la consola del navegador.
- **Modelo:** Gemini 3.1 Flash-Lite (rápido y económico), configurable en `.env`.

---

## 6. Gestión del código con Git

- **Repositorio:** <https://github.com/RIASLAB/portafolio>
- **Trabajo en equipo:** los dos integrantes hacen commits, cada uno desde su propia cuenta y con las partes que le corresponden según la distribución del trabajo.
- **Ramas:** la base del proyecto se construyó en `main`. Para la migración a React Router y useReducer, Jhon trabajó en la rama `feature/router-reducer` (rutas, chat y formulario) y Luis sobre `main` (ruta dinámica, filtros y README). Al final la rama se unió a `main` con `git merge`, sin conflictos:
  ```bash
  git checkout -b feature/router-reducer   # crear la rama y cambiarse a ella
  git push -u origin feature/router-reducer
  # ... commits de la rama ...
  git checkout main
  git merge --no-ff feature/router-reducer # unir la rama a main (con commit de merge)
  git push
  ```
- **Flujo de trabajo:** `git pull` → cambios → `git add .` → `git commit -m "mensaje descriptivo"` → `git push`.
- **Convención de mensajes:** verbo en infinitivo y descripción corta del cambio (por ejemplo, *"Agregar detalle de proyecto en sidebar"*).
- **Archivos excluidos** (`.gitignore`): `node_modules/`, `build/` y `.env`.

---

## 7. Cambios de la última semana

Después del primer avance, el proyecto se actualizó con los temas vistos en las últimas clases: **React Router**, **useReducer** y **ramas en Git**.

| Cambio | Antes | Ahora | Archivos |
|---|---|---|---|
| **Navegación con React Router** | La vista se elegía con un estado `vista` en el Context y renderizado condicional | Cada vista tiene su propia URL (`/`, `/proyectos`, `/stack`, `/contacto`, `/propuesta`) con `BrowserRouter`, `Routes` y `Route` | `index.js`, `App.js`, `config.js` |
| **Menú con NavLink** | Botones que cambiaban el estado | `NavLink` resalta la opción activa; los botones de llamado a la acción usan `Link` | `Navbar.js`, `Footer.js`, `Home.js`, `ValueProposition.js` |
| **Ruta dinámica del detalle** | El proyecto seleccionado se guardaba en un `useState` | "Ver detalle" abre `/proyectos/:id` y el proyecto se lee con `useParams`; el enlace se puede recargar o compartir | `Projects.js` |
| **Página de error 404** | No existía | Cualquier ruta que no exista muestra una página propia (`path="*"`) | `NotFound.js`, `styles.css` |
| **Formulario con useReducer** | Un `useState` para los campos, otro para los errores y otro para la confirmación | Un solo `useReducer` con las acciones `cambiar_campo`, `mostrar_errores`, `enviado` y `nuevo_mensaje` | `reducers/contactoReducer.js`, `ContactForm.js` |
| **Formulario que envía por WhatsApp** | Los datos solo se guardaban en `localStorage` | Al enviar, se abre WhatsApp con el mensaje listo (nombre, correo, teléfono y proyecto) dirigido al número del equipo | `services/whatsappService.js`, `ContactForm.js`, `config.js`, `.env.example` |
| **Filtros y paginación con useReducer** | Dos `useState` (filtros y página) | Un `useReducer`: al filtrar se vuelve a la página 1 en la misma acción | `reducers/proyectosReducer.js`, `Projects.js` |
| **Historial del chat con useReducer** | `useState` en el Context | `useReducer` con función de inicialización (`init`) que lee el historial de `localStorage` | `reducers/chatReducer.js`, `PortfolioContext.js` |
| **Ramas y merge en Git** | Todo en `main` | Rama `feature/router-reducer` unida a `main` con `git merge --no-ff` | Historial del repositorio |

**Nueva dependencia:** `react-router` 7 (compatible con React 18). Después de bajar los cambios hay que ejecutar `npm install`.

