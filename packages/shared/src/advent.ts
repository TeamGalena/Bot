import type { LinkEntry } from "./database/link";

export function withAdventDoors(
  link: LinkEntry,
  ...doors: number[]
): LinkEntry {
  if (doors.some((it) => it < 1 || it > 12)) {
    throw new Error("days must be between 1-12");
  }

  if (doors.length === 0) return link;
  const masks = doors.map((it) => 1 << (it - 1));
  const adventFlags = link.flags | masks.reduce((a, b) => a | b);
  return { ...link, adventFlags };
}

const Flags = Array.from({ length: 12 }, (_, i) => `advent:${i + 1}`);

export function getDoor(day: number) {
  if (day < 2 || day > 24) return null;
  return Math.floor(day / 2);
}

export function extractAdventDoors(mask: number): string[] {
  return Object.values(Flags).filter((_, i) => {
    const flagMask = 1 << i;
    return (flagMask & mask) !== 0;
  });
}
