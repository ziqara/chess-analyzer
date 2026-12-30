import { Paper, Text } from "@mantine/core";
import type { OpeningStats } from "../types/opening";

interface HighlightCardProps {
  label: string;
  opening: OpeningStats;
}

export function HighlightCard({ label, opening }: HighlightCardProps) {
  return (
    <Paper withBorder p="sm" ta="center" miw={80}>
      <Text size="sm" c="dimmed">
        {label}
      </Text>
      <Text size="xl" fw={700}>
        {`${opening.name} · ${opening.winrate}% · ${opening.games} games`}
      </Text>
    </Paper>
  );
}
