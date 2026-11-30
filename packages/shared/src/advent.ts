import type { LinkEntry } from "./database/link";

export function withAdventDays(link: LinkEntry, ...days: number[]): LinkEntry {
  if (days.some((it) => it < 1 || it > 12)) {
    throw new Error("days must be between 1-12");
  }

  if (days.length === 0) return link;
  const masks = days.map((it) => 1 << (it - 1));
  const adventFlags = link.flags | masks.reduce((a, b) => a | b);
  return { ...link, adventFlags };
}

const Flags = Array.from({ length: 12 }, (_, i) => `advent:${i + 1}`);

export function extractAdventDays(mask: number): string[] {
  return Object.values(Flags).filter((_, i) => {
    const flagMask = 1 << i;
    return (flagMask & mask) !== 0;
  });
}
