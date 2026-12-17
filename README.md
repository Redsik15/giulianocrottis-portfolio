# Portfolio de Giuliano Crotti (React + Vite)

## Cómo verlo en tu computadora
1. Instalar Node.js (versión 20 o más nueva) desde https://nodejs.org
2. Abrir una terminal en esta carpeta y ejecutar:
   ```
   npm install
   npm run dev
   ```
3. Abrir el enlace que aparece (normalmente http://localhost:5173).

## Cómo generar la versión para subir a internet
```
npm run build
```
Se crea la carpeta `dist/`. Esa carpeta es la página terminada: se puede subir tal cual a GitHub Pages, Netlify o Vercel.
(El zip ya trae una carpeta `dist/` lista.)

## Dónde cambiar cada cosa
- **Textos, enlaces, proyectos y habilidades:** `src/data.js` (no hace falta tocar nada más).
- **LinkedIn:** en `src/data.js`, poner la URL en `linkedin: ''`. Mientras esté vacío, no se muestra.
- **Colores:** al principio de `src/index.css` (tema oscuro arriba, tema claro en `[data-theme='light']`).
- **Video y capturas de SiGeRU:** carpeta `public/sigeru/`.

## Qué tiene de interactivo
- Menú que marca la sección que estás viendo, barra de progreso de lectura y menú hamburguesa en el celular.
- Botón para cambiar entre tema oscuro y claro (se recuerda).
- Texto que se escribe solo y terminal animada en la portada.
- Secciones que aparecen al hacer scroll.
- Filtros en Proyectos y en Habilidades.
- Tarjeta de SiGeRU con pestañas (video / capturas) y visor de capturas a pantalla completa (flechas, Escape o deslizar en el celular).
- Tarjetas que se inclinan con el mouse.
- Botón para copiar el email y botón de volver arriba.
