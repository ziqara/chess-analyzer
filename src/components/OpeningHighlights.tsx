import { Group } from "@mantine/core";
import type { OpeningStats } from "../types/opening";
import { HighlightCard } from "./HighlightCard";

interface OpeningHighlightsProps {
  openings: OpeningStats[];
}

const MIN_GAMES = 10;

export function OpeningHighlights({ openings }: OpeningHighlightsProps) {
  const bestOpenings = openings
    .filter((opening) => opening.games >= MIN_GAMES)
    .sort((a, b) => b.winrate - a.winrate);
  if (bestOpenings.length < 2) return null;

  const best = bestOpenings[0];
  const worst = bestOpenings.at(-1)!;

  return (
    <Group>
      <HighlightCard label="Best" opening={best} />
      <HighlightCard label="Worst" opening={worst} />
    </Group>
  );
}
