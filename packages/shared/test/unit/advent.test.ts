import type { LinkEntry } from "@teamgalena/shared/database";
import { expect, test } from "bun:test";
import { extractAdventDays, withAdventDays } from "../../src/advent";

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

  const modified = withAdventDays(initial, 1);
  expect(modified.adventFlags).toBe(0b000000000001);
});

test("adds advent days flags to mask", () => {
  const initial = createLinkEntry();

  const modified = withAdventDays(initial, 1, 2);
  expect(modified.adventFlags).toBe(0b000000000011);
});

test("extracts advent days to flags", () => {
  const extracted = extractAdventDays(0b000001100011);
  expect(extracted).toMatchObject([
    "advent:1",
    "advent:2",
    "advent:6",
    "advent:7",
  ]);
});
