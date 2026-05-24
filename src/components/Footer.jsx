import { MapPin, Phone, Clock, Bike } from 'lucide-react';
import { BRAND } from '../config/brand';
import { WEEKLY_HOURS, getCurrentDayLabel, formatShift } from '../config/hours';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-stone-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Historia */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold text-text-main mb-3">{BRAND.name}</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              {BRAND.history}
            </p>
            {BRAND.delivery && (
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-sm font-medium">
                <Bike className="w-4 h-4" aria-hidden="true" />
                Hacemos delivery
              </div>
            )}
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-sm font-bold text-text-main uppercase tracking-wide mb-4">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-text-muted">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-text-muted">
                <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>{BRAND.phone}</span>
              </li>
            </ul>
          </div>

          {/* Horarios */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-text-main uppercase tracking-wide mb-4">
              Horarios
            </h4>
            <ul className="space-y-2">
              {Array.from({ length: 7 }, (_, i) => {
                const dayIndex = i + 1 > 6 ? 0 : i + 1; // lunes=1 ... domingo=0
                const dayNames = [
                  "Domingo", "Lunes", "Martes", "Miércoles",
                  "Jueves", "Viernes", "Sábado",
                ];
                const label = dayNames[dayIndex];
                const isToday =
                  label.toLowerCase() === getCurrentDayLabel().toLowerCase();
                const shifts = WEEKLY_HOURS[dayIndex];
                return (
                  <li
                    key={dayIndex}
                    className={`flex items-start gap-2 text-sm ${
                      isToday ? 'font-semibold text-text-main' : 'text-text-muted'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <Clock
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                          isToday ? 'text-primary' : 'text-stone-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="w-20 shrink-0">{label}</span>
                    </div>
                    <span>
                      {shifts && shifts.length > 0
                        ? shifts.map(formatShift).join("  ·  ")
                        : "Cerrado"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-100 text-center text-xs text-stone-400">
          © {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
