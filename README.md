<div align="center">

# Giuliano Crotti — Portfolio

**Portfolio personal bilingüe (español / inglés) hecho con React + Vite y publicado en GitHub Pages.**

[![Publicar en GitHub Pages](https://github.com/Redsik15/giulianocrottis-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/Redsik15/giulianocrottis-portfolio/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![oxlint](https://img.shields.io/badge/lint-oxlint-5b5bd6)
![GitHub Pages](https://img.shields.io/badge/deploy-GitHub%20Pages-222?logo=github)

### 🌐 [redsik15.github.io/giulianocrottis-portfolio](https://redsik15.github.io/giulianocrottis-portfolio/)

</div>

## Qué muestra

| Sección | Contenido |
|---|---|
| **Inicio** | Presentación con texto que se escribe solo, terminal animada, foto y botón para descargar el CV (ES / EN). |
| **Sobre mí** | Formación (ESI - UTU), proyecto de grado y qué estoy buscando. |
| **Proyectos** | **SiGeRU** (proyecto de grado, destacado con video y capturas), **Chess Coach** y **Optimizador PC** (con video), La Guerra, RopaLoop, ejercicios PHP, redes/Linux y este portfolio. Filtros por categoría. |
| **Habilidades** | Tecnologías usadas en los proyectos, agrupadas y filtrables. |
| **Contacto** | Formulario (Web3Forms, sin exponer el email), teléfono y CV. |

Detalles interactivos: tema oscuro/claro recordado, cambio de idioma (`?lang=es` / `?lang=en`), menú que marca la sección activa, barra de progreso de lectura, secciones que aparecen al hacer scroll, tarjetas con inclinación 3D, visor de capturas a pantalla completa (flechas, Escape o deslizar en el celular) y **videos que se cargan recién al tocar play** (`preload="none"` con póster).

## Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | Componentes y estado (idioma, tema, filtros, visor) |
| Vite 8 | Desarrollo y build (`base: './'` para funcionar en cualquier subcarpeta) |
| CSS propio | Variables para los dos temas, diseño responsive, animaciones |
| oxlint | Linter (`npm run lint`) |
| GitHub Actions + GitHub Pages | Build y publicación automáticos en cada push a `main` (`.github/workflows/deploy.yml`) |
| Web3Forms | Envío del formulario de contacto |

## Desarrollo

Requisitos: Node.js 20 o más nuevo.

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint
npm run build     # genera dist/
npm run preview   # sirve dist/ para revisarlo
```

## Dónde cambiar cada cosa

- **Textos, enlaces, proyectos y habilidades:** `src/data.js`, en los dos idiomas (`es` y `en`). No hace falta tocar los componentes.
- **Agregar un video a un proyecto:** poné el `.mp4` y su póster `.jpg` en `public/proyectos/` y agregá `video: { src, poster }` al proyecto en `src/data.js` (ver el objeto `videos`).
- **LinkedIn:** en `src/data.js`, `linkedin: ''`. Mientras esté vacío, no se muestra.
- **Colores:** al principio de `src/index.css` (tema oscuro arriba, tema claro en `[data-theme='light']`).
- **Video y capturas de SiGeRU:** `public/sigeru/`.

## Estructura

```
├── index.html            # metadatos y vista previa al compartir (Open Graph)
├── public/               # CV, foto, imágenes y videos de proyectos
├── src/
│   ├── data.js           # todo el contenido, en español e inglés
│   ├── lang.jsx          # proveedor de idioma
│   ├── useLang.js        # contexto + hook del idioma
│   ├── hooks.js
│   ├── components/       # Header, Hero, About, Projects, Skills, Contact, Lightbox…
│   └── index.css
└── .github/workflows/deploy.yml
```

## Autor

**Giuliano Crotti** — [@Redsik15](https://github.com/Redsik15)
