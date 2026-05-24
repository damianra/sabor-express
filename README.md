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

```bash
# Compilar y desplegar automáticamente
npm run deploy
```

El proyecto está configurado con `base: './'` en `vite.config.js` para compatibilidad total con GitHub Pages.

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
