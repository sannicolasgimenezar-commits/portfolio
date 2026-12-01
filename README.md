# Portfolio de Santiago Giménez

Sitio personal de una sola página hecho con React y Vite.

## Qué incluye
- Presentación, proyectos destacados, catálogo por repositorio, habilidades, trayectoria y contacto
- Diseño responsive y navegación con teclado
- Contenido centralizado en `src/datos.js`
- Contacto mediante el programa de correo del visitante (sin servidor)

## Cómo ejecutarlo
Requiere Node.js 20.19 o superior.

```bash
npm install
npm run dev
```

Para generar la versión de producción: `npm run build`.

## Publicación
El flujo de `.github/workflows/deploy.yml` publica el sitio en GitHub Pages con cada cambio en `main`.
En el repositorio, elegir **Settings → Pages → Source: GitHub Actions**.
