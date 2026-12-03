import type { LinkEntry } from "@teamgalena/shared/database";
import { expect, test } from "bun:test";
import {
  dayToDoor,
  extractAdventDoorFlags,
  withAdventDoors,
} from "../../src/advent";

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
  const extracted = extractAdventDoorFlags(0b000001100011);
  expect(extracted).toMatchObject([
    "advent:1",
    "advent:2",
    "advent:6",
    "advent:7",
  ]);
});

test("openes correct doors for days", () => {
  expect(dayToDoor(2)).toBe(1);
  expect(dayToDoor(3)).toBe(1);
  expect(dayToDoor(4)).toBe(2);
  expect(dayToDoor(5)).toBe(2);
  expect(dayToDoor(6)).toBe(3);
  expect(dayToDoor(7)).toBe(3);
  expect(dayToDoor(1)).toBe(null);
});
