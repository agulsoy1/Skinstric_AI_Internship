export function capitalizeFirstLetter(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function getHighest(data: Record<string, number>) {
  return Object.entries(data).reduce((a, b) => (a[1] > b[1] ? a : b))[0];
}

export function sortAgeEntries(entries: [string, number][]) {
  return entries.sort(([a], [b]) => parseInt(a) - parseInt(b));
}

export function sortProbabilityEntries(entries: [string, number][]) {
  return entries.sort(([, a], [, b]) => b - a);
}