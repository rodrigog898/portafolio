# Portafolio — Rodrigo Aravena

Portafolio personal construido con **Nuxt 4**. Diseño minimalista oscuro con tipografías
Instrument Serif (titulares), Instrument Sans (texto) y JetBrains Mono (etiquetas).

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # sitio estático en .output/public (para GitHub Pages)
```

## Estructura

- `app/data/portfolio.ts` — todo el contenido (experiencia, proyectos, cursos…). Edita aquí.
- `app/components/` — una sección por componente.
- `app/assets/css/main.css` — tokens de diseño (colores, fuentes) y estilos globales.
- `public/` — imágenes, CV, favicon y CNAME.
- `backup/` — versión anterior en HTML/CSS/JS estático.
