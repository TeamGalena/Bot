export enum AdventMod {
  OREGANIZED = "O",
  WINDSWEPT = "W",
  NETHERMORE = "N",
  CREATURE_FEATURE = "C",
  REMIX = "R",
}

export type AdventDoor =
  | {
      type: "mod";
      mod: AdventMod;
    }
  | {
      type: "hat";
      door: number;
    };

const mod = (mod: AdventMod): AdventDoor => ({ type: "mod", mod });
const hat = (door: number): AdventDoor => ({
  type: "hat",
  door,
});

export const ADVENT_DOORS: AdventDoor[] = [
  /*  1 */ mod(AdventMod.WINDSWEPT), // bouquets
  /*  2 */ hat(1), // elder hat
  /*  3 */ mod(AdventMod.OREGANIZED), // silver platter
  /*  4 */ hat(2), // pinecone hat
  /*  5 */ mod(AdventMod.WINDSWEPT), // muddy sprouts & milkweed
  /*  6 */ hat(3), // frozen hat
  /*  7 */ mod(AdventMod.OREGANIZED), // moon dial
  /*  8 */ hat(4), // chimney hat
  /*  9 */ mod(AdventMod.WINDSWEPT), // music disc
  /* 10 */ hat(5), // raindeer hat
  /* 11 */ hat(6), // hanukkah hat
  /* 12 */ mod(AdventMod.OREGANIZED), // urn
  /* 13 */ mod(AdventMod.WINDSWEPT),
  /* 14 */ hat(7),
  /* 15 */ mod(AdventMod.REMIX),
  /* 16 */ hat(8),
  /* 17 */ mod(AdventMod.WINDSWEPT),
  /* 18 */ hat(9),
  /* 19 */ mod(AdventMod.OREGANIZED),
  /* 20 */ hat(10),
  /* 21 */ mod(AdventMod.WINDSWEPT),
  /* 22 */ hat(11),
  /* 23 */ mod(AdventMod.OREGANIZED),
  /* 24 */ hat(12),
];

if (ADVENT_DOORS.length != 24) {
  throw new Error("less ore more than 24 advent doors in array");
}

export function adventDoor(day: number) {
  if (day < 1 || day > 24) return null;
  return ADVENT_DOORS[day - 1];
}
