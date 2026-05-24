import { Flame, ShoppingCart } from 'lucide-react';
import { BRAND } from '../config/brand';
import StatusBadge from './StatusBadge';

export default function Header({ onCartClick, cartCount }) {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="w-7 h-7 text-primary" aria-hidden="true" />
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-text-main leading-tight tracking-tight">
              {BRAND.name}
            </h1>
            <span className="text-[11px] text-text-muted leading-tight">
              {BRAND.tagline}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <StatusBadge />
          <button
            onClick={onCartClick}
            aria-label="Abrir carrito"
            className="relative p-2 rounded-xl hover:bg-stone-100 transition-all duration-200 active:scale-95"
          >
            <ShoppingCart className="w-6 h-6 text-text-main" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 flex items-center justify-center bg-primary text-white text-xs font-bold rounded-full px-1">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
