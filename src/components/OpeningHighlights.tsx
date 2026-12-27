import type { OpeningStats } from "../utils/getOpeningStats";

interface OpeningHighlightsProps {
  openings: OpeningStats[];
}

export function OpeningHighlights({ openings }: OpeningHighlightsProps) {
  const bestOpenings = openings
    .filter((opening) => opening.games >= 5)
    .sort((a, b) => b.winrate - a.winrate);
  if (bestOpenings.length < 2) return null;

  const best = bestOpenings[0];
  const worst = bestOpenings.at(-1)!;

  return (
    <div>
      <p>
        Best: {best.name}, {best.winrate}% ({best.games} games)
      </p>
      <p>
        Worst: {worst.name}, {worst.winrate}% ({worst.games} games)
      </p>
    </div>
  );
}
