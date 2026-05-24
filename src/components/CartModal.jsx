import { useEffect, useRef, useCallback, useMemo } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { BRAND } from '../config/brand';
import useCartStore from '../store/useCartStore';

const CATEGORY_EMOJI = {
  pizzas: '🍕',
  hamburguesas: '🍔',
  empanadas: '🥟',
  bebidas: '🥤',
};

const MONEY_EMOJI = '💰';
const PLATE_EMOJI = '🍽️';

const formatter = new Intl.NumberFormat(BRAND.locale, {
  style: 'currency',
  currency: BRAND.currency,
  minimumFractionDigits: 0,
});

export default function CartModal({ isOpen, onClose, items, onUpdateQty, onRemove, totalPrice }) {
  const overlayRef = useRef(null);
  const dialogRef = useRef(null);

  const whatsappUrl = useMemo(() => {
    if (items.length === 0) return '#';
    const lines = items.map((item) => {
      const subtotal = item.price * item.quantity;
      const emoji = CATEGORY_EMOJI[item.category] || PLATE_EMOJI;
      return `${emoji} ${item.name} x${item.quantity} - ${formatter.format(subtotal)}`;
    });
    const message = [
      `Hola, quiero hacer un pedido a ${BRAND.name}:`,
      '',
      ...lines,
      '',
      `${MONEY_EMOJI} TOTAL: ${formatter.format(totalPrice)}`,
    ].join('\n');
    return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
  }, [items, totalPrice]);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const firstFocusable = dialogRef.current?.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      firstFocusable?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) handleClose();
      }}
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
      aria-hidden="false"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        className="w-full sm:max-w-[480px] sm:mx-4 bg-white sm:rounded-2xl rounded-t-2xl shadow-2xl max-h-[85vh] sm:max-h-[80vh] mt-auto sm:mt-0 flex flex-col animate-in zoom-in-95 slide-in-from-bottom-4 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold text-text-main">Tu pedido</h2>
            <span className="text-sm text-text-muted">({items.length} producto{items.length !== 1 ? 's' : ''})</span>
          </div>
          <button
            onClick={handleClose}
            aria-label="Cerrar carrito"
            className="p-2 rounded-lg hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="w-12 h-12 text-stone-300 mb-3" />
              <p className="text-text-muted font-medium">Tu carrito está vacío</p>
              <p className="text-sm text-stone-400 mt-1">Agrega productos para comenzar tu pedido</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover bg-stone-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-main truncate">{item.name}</p>
                    <p className="text-sm text-primary font-medium mt-0.5">
                      {formatter.format(item.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                      aria-label={`Disminuir cantidad de ${item.name}`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg border border-stone-200 hover:bg-stone-50 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5 text-text-main" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold text-text-main">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                      aria-label={`Aumentar cantidad de ${item.name}`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg border border-stone-200 hover:bg-stone-50 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 text-text-main" />
                    </button>
                    <button
                      onClick={() => onRemove(item.id)}
                      aria-label={`Eliminar ${item.name} del carrito`}
                      className="ml-1 p-1.5 rounded-lg hover:bg-red-50 text-stone-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-stone-100 bg-stone-50 sm:rounded-b-2xl rounded-b-none">
            <div className="flex items-center justify-between mb-4">
              <span className="text-text-muted font-medium">Total</span>
              <span className="text-xl font-bold text-text-main">{formatter.format(totalPrice)}</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleClose}
                className="flex-1 px-4 py-2.5 rounded-xl border border-stone-200 text-text-main font-medium hover:bg-white transition-colors"
              >
                Cerrar
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  useCartStore.getState().clearCart();
                  handleClose();
                }}
                className="flex-1 px-4 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary-hover active:scale-[0.98] transition-all duration-200 shadow-sm text-center"
              >
                Continuar
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
