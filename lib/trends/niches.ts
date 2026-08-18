export const NICHES = ["travel", "food", "fitness", "fashion", "comedy"] as const;

export type Niche = (typeof NICHES)[number];

export function isNiche(value: string): value is Niche {
  return (NICHES as readonly string[]).includes(value);
}
