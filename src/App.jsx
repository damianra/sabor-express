import { useState, useMemo, useCallback } from 'react';
import { AlertTriangle } from 'lucide-react';
import products from './data/products.json';
import useCartStore from './store/useCartStore';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import CartModal from './components/CartModal';
import Footer from './components/Footer';

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('todos');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.getTotalPrice)();
  const totalItems = useCartStore((s) => s.getTotalItems)();

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = category === 'todos' || p.category === category;
      const matchesSearch =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const handleAdd = useCallback(
    (product) => {
      addItem(product);
    },
    [addItem]
  );

  return (
    <div className="min-h-screen bg-bg-page">
      {/* Banner demo */}
      <div className="bg-amber-100 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-sm text-amber-800">
          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="font-medium">Tienda de demostración</span>
          <span className="hidden sm:inline">— Las compras son ficticias. Este sitio es solo una muestra.</span>
        </div>
      </div>

      <Header onCartClick={() => setIsCartOpen(true)} cartCount={totalItems} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <CategoryFilter active={category} onChange={setCategory} />

        {/* Product Grid */}
        <section aria-label="Productos" className="mt-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-text-muted text-lg font-medium">
                No se encontraron productos
              </p>
              <p className="text-stone-400 text-sm mt-1">
                Probá con otra búsqueda o categoría
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={handleAdd}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        onUpdateQty={updateQuantity}
        onRemove={removeItem}
        totalPrice={totalPrice}
      />

      <Footer />
    </div>
  );
}
