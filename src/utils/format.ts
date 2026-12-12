const xpFormatter = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 0,
});

const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const ratingFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** Formats an XP amount in pt-BR, without currency: `1248` -> `"1.248 XP"`. */
export function formatXp(points: number): string {
  return `${xpFormatter.format(points)} XP`;
}

/** Formats a BRL amount in pt-BR: `38` -> `"R$ 38,00"`. */
export function formatBRL(amount: number): string {
  return brlFormatter.format(amount);
}

/** Formats a rating with one decimal in pt-BR: `4.8` -> `"4,8"`. */
export function formatRating(value: number): string {
  return ratingFormatter.format(value);
}

/**
 * Formats a countdown (floored to whole seconds): `mm:ss` under an hour,
 * `h:mm:ss` under a day, `Nd hh:mm:ss` beyond.
 */
export function formatMmSs(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const two = (n: number) => String(n).padStart(2, "0");
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  // A coupon's code may last hours or days (KAN-57): never "2880:00".
  if (days > 0) return `${days}d ${two(hours)}:${two(minutes)}:${two(seconds)}`;
  if (hours > 0) return `${hours}:${two(minutes)}:${two(seconds)}`;
  return `${two(minutes)}:${two(seconds)}`;
}

/** Formats a date as `DD/MM` (pt-BR short day/month). */
export function formatDayMonth(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}`;
}
