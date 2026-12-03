import type { LinkEntry } from "@teamgalena/shared/database";
import { expect, test } from "bun:test";
import { extractAdventDoors, getDoor, withAdventDoors } from "../../src/advent";

function createLinkEntry(values: Partial<LinkEntry> = {}): LinkEntry {
  return {
    id: -1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    discordId: "test-id",
    flags: 0,
    adventFlags: 0,
    rank: 99,
    uuid: "test-uuid",
    ...values,
  };
}

test("adds advent days to mask", () => {
  const initial = createLinkEntry();

  const modified = withAdventDoors(initial, 1);
  expect(modified.adventFlags).toBe(0b000000000001);
});

test("adds advent days flags to mask", () => {
  const initial = createLinkEntry();

  const modified = withAdventDoors(initial, 1, 2);
  expect(modified.adventFlags).toBe(0b000000000011);
});

test("extracts advent days to flags", () => {
  const extracted = extractAdventDoors(0b000001100011);
  expect(extracted).toMatchObject([
    "advent:1",
    "advent:2",
    "advent:6",
    "advent:7",
  ]);
});

test("openes correct doors for days", () => {
  expect(getDoor(2)).toBe(1);
  expect(getDoor(3)).toBe(1);
  expect(getDoor(4)).toBe(2);
  expect(getDoor(5)).toBe(2);
  expect(getDoor(6)).toBe(3);
  expect(getDoor(7)).toBe(3);
  expect(getDoor(1)).toBe(null);
});
