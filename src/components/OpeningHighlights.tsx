import { SimpleGrid } from "@mantine/core";
import type { OpeningStats } from "../types/opening";
import { HighlightCard } from "./HighlightCard";
import { UNKNOWN_OPENING } from "../utils/getOpeningName";

interface OpeningHighlightsProps {
  openings: OpeningStats[];
}

const MIN_GAMES = 10;

export function OpeningHighlights({ openings }: OpeningHighlightsProps) {
  const bestOpenings = openings
    .filter(
      (opening) =>
        opening.games >= MIN_GAMES && opening.name !== UNKNOWN_OPENING,
    )
    .sort((a, b) => b.winrate - a.winrate);

  const hasEnough = bestOpenings.length >= 2;

  const best = hasEnough ? bestOpenings[0] : undefined;
  const worst = hasEnough ? bestOpenings.at(-1) : undefined;

  return (
    <SimpleGrid cols={2}>
      <HighlightCard label="Best" opening={best} color="green" />
      <HighlightCard label="Worst" opening={worst} color="red" />
    </SimpleGrid>
  );
}
