"use client";

import { NICHES } from "@/lib/trends/niches";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function NicheSelector({ value, onChange }: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border border-border rounded px-3 py-2 capitalize bg-surface text-foreground shrink-0"
    >
      {NICHES.map((niche) => (
        <option key={niche} value={niche} className="capitalize">
          {niche}
        </option>
      ))}
    </select>
  );
}
