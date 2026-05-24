import { useMemo } from 'react';
import { isCurrentlyOpen, getNextOpeningText } from '../config/hours';

export default function StatusBadge() {
  const status = useMemo(() => {
    const open = isCurrentlyOpen();
    return {
      open,
      text: open ? 'Abierto ahora' : 'Cerrado',
      next: open ? null : getNextOpeningText(),
    };
  }, []);

  return (
    <div
      className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
        status.open
          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
          : 'bg-red-50 border-red-200 text-red-700'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          status.open ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'
        }`}
        aria-hidden="true"
      />
      <span>{status.text}</span>
      {!status.open && status.next && (
        <span className="hidden sm:inline text-[11px] opacity-80">
          · {status.next}
        </span>
      )}
    </div>
  );
}
