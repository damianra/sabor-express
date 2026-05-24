// 0=domingo, 1=lunes ... 6=sábado
export const WEEKLY_HOURS = {
  1: [
    { open: "09:00", close: "12:00" },
    { open: "19:00", close: "00:00" },
  ],
  2: [
    { open: "09:00", close: "12:00" },
    { open: "19:00", close: "00:00" },
  ],
  3: [
    { open: "09:00", close: "12:00" },
    { open: "19:00", close: "00:00" },
  ],
  4: [
    { open: "09:00", close: "12:00" },
    { open: "19:00", close: "00:00" },
  ],
  5: [
    { open: "09:00", close: "12:00" },
    { open: "19:00", close: "00:00" },
  ],
  6: [
    { open: "09:00", close: "12:00" },
    { open: "19:00", close: "00:00" },
  ],
  // domingo cerrado
};

const DAY_NAMES = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];

function toMinutes(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
}

export function isCurrentlyOpen() {
  const now = new Date();
  const day = now.getDay();
  const shifts = WEEKLY_HOURS[day];
  if (!shifts || shifts.length === 0) return false;

  const current = now.getHours() * 60 + now.getMinutes();
  return shifts.some((s) => {
    const open = toMinutes(s.open);
    let close = toMinutes(s.close);
    if (close === 0) close = 24 * 60; // medianoche = 1440
    return current >= open && current < close;
  });
}

/**
 * Devuelve un string legible sobre cuándo abre la próxima vez.
 */
export function getNextOpeningText() {
  const now = new Date();
  const currentDay = now.getDay();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Buscar en los próximos 7 días
  for (let offset = 0; offset < 7; offset++) {
    const checkDay = (currentDay + offset) % 7;
    const shifts = WEEKLY_HOURS[checkDay];
    if (!shifts || shifts.length === 0) continue;

    for (const shift of shifts) {
      const openMin = toMinutes(shift.open);
      const closeMin = toMinutes(shift.close) || 24 * 60;

      if (offset === 0) {
        // Hoy: ¿ya pasó la apertura?
        if (openMin > currentMinutes) {
          return `Abre hoy a las ${shift.open}`;
        }
        // Si estamos dentro del horario de cierre, no deberíamos estar acá
        // porque isCurrentlyOpen sería true
        if (currentMinutes < closeMin) {
          continue; // estamos en un turno, se maneja afuera
        }
      } else {
        const dayName = offset === 1 ? "mañana" : DAY_NAMES[checkDay].toLowerCase();
        return `Abre ${dayName} a las ${shift.open}`;
      }
    }
  }
  return "Próximamente";
}

export function getCurrentDayLabel() {
  const now = new Date();
  const day = now.getDay();
  return DAY_NAMES[day];
}

export function formatShift(shift) {
  return `${shift.open} – ${shift.close === "00:00" ? "00:00" : shift.close}`;
}
