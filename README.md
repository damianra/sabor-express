# Sabor Express

> **Tu antojo, al instante**

Single Page Application (SPA) de comida rápida construida con React + Vite + Tailwind CSS.

## Stack Tecnológico

- **React 19** + Vite 6
- **Tailwind CSS 3** con tema personalizado
- **Zustand** para gestión de estado del carrito
- **Lucide React** para iconos
- **gh-pages** para despliegue en GitHub Pages

## Instalación y ejecución local

```bash
# Clonar e instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

## Despliegue en GitHub Pages

La primera vez:

1. Crear el repositorio en GitHub (ej: `damianra/sabor-express`).
2. Subir el código:
   ```bash
   git remote add origin git@github.com:damianra/sabor-express.git
   git push -u origin master
   ```
3. Publicar la web:
   ```bash
   npm run deploy
   ```

Para actualizaciones futuras, solo ejecutar:

```bash
npm run deploy
```

Esto compila (`vite build`) y sube la carpeta `dist/` a la rama `gh-pages`.

Luego, activar GitHub Pages en `https://github.com/damianra/sabor-express/settings/pages`:
- **Source**: Deploy from a branch
- **Branch**: `gh-pages` / `(root)`

La URL será: `https://damianra.github.io/sabor-express`

**Nota:** El proyecto usa `base: './'` en `vite.config.js` para compatibilidad con rutas relativas de GitHub Pages.

## Estructura del proyecto

```
src/
├── config/
│   └── brand.js          # Configuración de marca
├── data/
│   └── products.json     # Catálogo de productos
├── components/
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── CategoryFilter.jsx
│   ├── ProductCard.jsx
│   └── CartModal.jsx
├── store/
│   └── useCartStore.js   # Zustand + persistencia localStorage
├── App.jsx
├── main.jsx
└── index.css
```

## Funcionalidades

- Grid responsive de productos con imágenes de Unsplash
- Filtro por categoría: Pizzas, Hamburguesas, Empanadas, Bebidas
- Búsqueda en tiempo real por nombre y descripción
- Carrito de compras con cantidades ajustables
- Persistencia del carrito en `localStorage`
- Modal accesible (ESC para cerrar, clic fuera, focus trapping)
- Totalmente responsive (1 a 4 columnas según viewport)
