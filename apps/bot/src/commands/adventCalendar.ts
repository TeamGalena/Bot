import { doorToDays } from "@teamgalena/shared/advent";
import { getAdventDoors } from "@teamgalena/shared/database";
import type { ChatInputCommandInteraction } from "discord.js";
import { SlashCommandBuilder } from "discord.js";

export const command = new SlashCommandBuilder()
  .setName("advent")
  .setDescription("view the advent calendar");

const enum DoorStatus {
  UNKNOWN = "#",
  CLAIMED = "H",
  CLAIMABLE = "?",
  OREGANIZED = "O",
  WINDSWEPT = "W",
}

type CalendarDay = {
  day: number;
  door: DoorStatus;
};

export async function execute(interaction: ChatInputCommandInteraction) {
  const now = new Date();

  if (now.getUTCMonth() !== 11) {
    return interaction.reply("there is no active advent calendar");
  }

  await interaction.deferReply({ ephemeral: true });

  const isToday = ({ day }: CalendarDay) => day === now.getUTCDate();

  function print(days: CalendarDay[]) {
    return [
      days.map((it) => (isToday(it) ? "═  " : "   ")).join(""),
      days.map((it) => `${it.day}`.padEnd(3, " ")).join(""),
      days.map((it) => it.door.padEnd(3, " ")).join(""),
      days.map((it) => (isToday(it) ? "═  " : "   ")).join(""),
    ];
  }

  const doors: DoorStatus[] = Array.from({ length: 24 }, (_, i) => {
    const day = i + 1;
    if (day <= now.getUTCDate()) {
      if (day % 2 === 0) {
        return DoorStatus.CLAIMABLE;
      } else if (day % 4 === 1) {
        return DoorStatus.WINDSWEPT;
      } else {
        return DoorStatus.OREGANIZED;
      }
    }
    return DoorStatus.UNKNOWN;
  });

  try {
    const claimed = await getAdventDoors(interaction.user.id);
    claimed.forEach((door) => {
      const [start] = doorToDays(door);
      if (!start) return;
      doors[start - 1] = DoorStatus.CLAIMED;
    });
  } catch {
    // ignore
  }

  const days = doors.map<CalendarDay>((door, i) => ({ day: i + 1, door }));

  if (interaction.isRepliable()) {
    const lines = [
      "```",
      ...print(days.slice(0, 12)),
      ...print(days.slice(12)),
      "",
      "Legend:",
      "  W(indswept), O(reganized), H(at)",
      "  # Closed, ? /claim-able",
      "```",
    ];
    await interaction.editReply(lines.join("\n"));
  }
}
