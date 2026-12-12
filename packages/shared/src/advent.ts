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
  const adventFlags = link.adventFlags | masks.reduce((a, b) => a | b);
  return { ...link, adventFlags };
}

export function extractAdventDoors(mask: number): number[] {
  return Array.from({ length: 12 }, (_, i) => i + 1).filter((door) => {
    const flagMask = 1 << (door - 1);
    return (flagMask & mask) !== 0;
  });
}

export function extractAdventDoorFlags(mask: number): string[] {
  return extractAdventDoors(mask).map((door) => `advent:${door}`);
}
