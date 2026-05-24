const CATEGORIES = [
  { key: 'todos', label: 'Todos' },
  { key: 'pizzas', label: 'Pizzas' },
  { key: 'hamburguesas', label: 'Hamburguesas' },
  { key: 'empanadas', label: 'Empanadas' },
  { key: 'bebidas', label: 'Bebidas' },
];

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" role="group" aria-label="Filtrar por categoría">
      {CATEGORIES.map((cat) => {
        const isActive = active === cat.key;
        return (
          <button
            key={cat.key}
            onClick={() => onChange(cat.key)}
            aria-pressed={isActive}
            className={
              `shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ` +
              (isActive
                ? 'bg-primary text-white shadow-md'
                : 'bg-white text-text-muted border border-stone-200 hover:bg-stone-50 hover:text-text-main')
            }
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
