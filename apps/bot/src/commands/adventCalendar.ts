import { getAdventDoors } from "@teamgalena/shared/database";
import type { ChatInputCommandInteraction } from "discord.js";
import { SlashCommandBuilder } from "discord.js";
import { ADVENT_DOORS } from "../advent";

export const command = new SlashCommandBuilder()
  .setName("advent")
  .setDescription("view the advent calendar");

const enum DoorStatus {
  UNKNOWN = "#",
  CLAIMED = "H",
  CLAIMABLE = "?",
}

type CalendarDay = {
  day: number;
  status: string;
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
      days.map((it) => it.status.padEnd(3, " ")).join(""),
      days.map((it) => (isToday(it) ? "═  " : "   ")).join(""),
    ];
  }

  let claimed: number[] = [];
  try {
    claimed = await getAdventDoors(interaction.user.id);
  } catch {
    // ignore
  }

  const statuses = ADVENT_DOORS.map((door, i) => {
    const day = i + 1;
    if (day > now.getUTCDate()) {
      return DoorStatus.UNKNOWN;
    }

    if (door.type === "hat") {
      if (claimed.includes(door.door)) return DoorStatus.CLAIMED;
      return DoorStatus.CLAIMABLE;
    } else {
      return door.mod;
    }
  });

  const days = statuses.map<CalendarDay>((status, i) => ({
    day: i + 1,
    status,
  }));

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
