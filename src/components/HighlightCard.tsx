import { Paper, Text } from "@mantine/core";
import type { OpeningStats } from "../types/opening";

interface HighlightCardProps {
  label: string;
  opening?: OpeningStats;
  color: string;
}

export function HighlightCard({ label, opening, color }: HighlightCardProps) {
  return (
    <Paper withBorder p="sm" ta="center">
      <Text size="sm" c="dimmed">
        {label}
      </Text>
      <Text size="lg" fw={700}>
        {opening?.name ?? "-"}
      </Text>
      <Text size="xl" fw={700} c={color}>
        {opening ? `${opening?.winrate}%` : "-"}
      </Text>
      <Text size="sm" c="dimmed">
        {opening ? `${opening?.games} games` : "not enough games"}
      </Text>
    </Paper>
  );
}
