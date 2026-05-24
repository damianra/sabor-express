import { ShoppingCart } from 'lucide-react';
import { BRAND } from '../config/brand';

const formatter = new Intl.NumberFormat(BRAND.locale, {
  style: 'currency',
  currency: BRAND.currency,
  minimumFractionDigits: 0,
});

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-text-main leading-tight">
          {product.name}
        </h3>
        <p className="text-sm text-text-muted line-clamp-2 mt-1 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-semibold text-primary">
            {formatter.format(product.price)}
          </span>
          <button
            onClick={() => onAdd(product)}
            aria-label={`Agregar ${product.name} al carrito`}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-hover active:scale-95 transition-all duration-200 shadow-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
