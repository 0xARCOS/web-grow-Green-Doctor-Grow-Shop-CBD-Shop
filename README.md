# Green Doctor — Grow Shop & CBD Shop

Web corporativa (landing de una página) para **Green Doctor**, grow shop y tienda de CBD en Alcalá de Henares, con estética de los años 50: *Where Vibes Meet Growth*.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS%20Modules-000000?style=for-the-badge&logo=cssmodules&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

## Secciones

- **Navbar** fija que cambia de estilo al hacer scroll, menú móvil y acceso directo a WhatsApp.
- **Hero** con eslogan y cifras destacadas.
- **Ticker** con texto en desplazamiento continuo.
- **Categorías**: Ropa, Música & Merch, CBD Premium y Material de Cultivo.
- **Productos destacados**: carrusel con flechas, puntos de navegación y arrastre; las tarjetas se voltean para mostrar la descripción.
- **Sobre nosotros**.
- **Testimonios** y llamada a etiquetar la cuenta de Instagram.
- **Contacto**: WhatsApp, Instagram y mapa de Google Maps de Alcalá de Henares.
- **Footer**.

Las animaciones de entrada al hacer scroll usan `IntersectionObserver` (clases `fade-up` / `fade-in`).

## Tecnologías

- React 18 + Vite 5 (`@vitejs/plugin-react`)
- CSS Modules por componente y estilos globales en `src/index.css`
- Google Fonts: Archivo Black, IBM Plex Sans/Mono y Dancing Script

## Estructura

```
.
├── index.html
├── netlify.toml
├── public/favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/   # Navbar, Hero, Ticker, Categories, FeaturedProducts,
                      # About, Testimonials, Contact, Footer (+ .module.css)
```

## Ejecutar en local

```bash
npm install
npm run dev       # servidor de desarrollo de Vite
npm run build     # build de producción en dist/
npm run preview   # sirve el build localmente
```

## Despliegue

Configurado para Netlify (`netlify.toml`): ejecuta `npm run build`, publica `dist/` y redirige todas las rutas a `index.html`.

## Notas

El número de WhatsApp de los enlaces es un marcador de posición (`34XXXXXXXXX`) pendiente de sustituir por el real.

## Autor

Ariel Arcos — [@0xARCOS](https://github.com/0xARCOS)
