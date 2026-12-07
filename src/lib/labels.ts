export const MONTHS = [
  { id: "jan", short: "Jan", long: "January" },
  { id: "feb", short: "Feb", long: "February" },
  { id: "mar", short: "Mar", long: "March" },
  { id: "apr", short: "Apr", long: "April" },
  { id: "may", short: "May", long: "May" },
  { id: "jun", short: "Jun", long: "June" },
  { id: "jul", short: "Jul", long: "July" },
  { id: "aug", short: "Aug", long: "August" },
  { id: "sep", short: "Sep", long: "September" },
  { id: "oct", short: "Oct", long: "October" },
  { id: "nov", short: "Nov", long: "November" },
  { id: "dec", short: "Dec", long: "December" },
] as const;

export type MonthId = (typeof MONTHS)[number]["id"];
export type Rating = "great" | "good" | "avoid";

export const RATINGS: Record<Rating, { label: string; className: string; dot: string }> = {
  great: { label: "Great time to go", className: "bg-teal text-white", dot: "bg-teal" },
  good: { label: "Good, with trade-offs", className: "bg-sun text-ink", dot: "bg-sun" },
  avoid: { label: "Best avoided", className: "bg-ink/10 text-ink/60", dot: "bg-ink/25" },
};

export const SAFETY: Record<string, { label: string; emoji: string; className: string }> = {
  "very-safe": { label: "Very safe for solo travellers", emoji: "🟢", className: "bg-teal/15 text-teal" },
  safe: { label: "Safe with normal precautions", emoji: "🟡", className: "bg-sun/25 text-ink" },
  "take-care": { label: "Take extra care", emoji: "🟠", className: "bg-coral/15 text-coral" },
};

export const TOPICS: Record<string, { label: string; emoji: string }> = {
  safety: { label: "Safety", emoji: "🛡️" },
  money: { label: "Money", emoji: "💶" },
  friends: { label: "Making friends", emoji: "🤝" },
  planning: { label: "Planning", emoji: "🗺️" },
};

export const VIBES: Record<string, { label: string; emoji: string }> = {
  social: { label: "Social, not wild", emoji: "🍻" },
  party: { label: "Party hostel", emoji: "🎉" },
  chill: { label: "Chill & quiet", emoji: "🌿" },
};

export function euro(n?: number | null) {
  if (n == null) return "";
  return `€${Math.round(n)}`;
}

/** Map seasons group into a lookup by month id. */
export function seasonMap(
  seasons: { month: string | null; rating: string | null; note: string | null }[],
) {
  const map = new Map<string, { rating: Rating; note: string | null }>();
  for (const s of seasons) {
    if (s.month && s.rating) map.set(s.month, { rating: s.rating as Rating, note: s.note });
  }
  return map;
}
