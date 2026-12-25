export function dateOnlyFormatter(date: string, locale = "id-ID") {
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? new Date(`${date}T00:00:00`)
    : new Date(date);

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function addDaysToDate(date: string, days: number) {
  const parsed = new Date(date);
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString();
}

export function dateFormatter(date: string, locale = "id-ID") {
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return dateFormatter.format(new Date(date));
}
