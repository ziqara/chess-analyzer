import { getOpeningName } from "./getOpeningName";
import { getResult, type Game } from "./getResult";

interface OpeningCounts {
  games: number;
  wins: number;
  draws: number;
  losses: number;
}

export interface OpeningStats extends OpeningCounts {
  name: string;
  winrate: number;
}

export function getOpeningStats(games: Game[], nick: string) {
  const cache = new Map<string, OpeningCounts>();
  for (const item of games) {
    const openingName = getOpeningName(item.eco);

    if (!cache.has(openingName)) {
      cache.set(openingName, { games: 0, wins: 0, draws: 0, losses: 0 });
    }

    const obj = cache.get(openingName)!;

    obj.games += 1;

    const result = getResult(item, nick);
    if (result === "win") {
      obj.wins += 1;
    }
    if (result === "draw") {
      obj.draws += 1;
    }
    if (result === "loss") {
      obj.losses += 1;
    }
  }

  const stats: OpeningStats[] = [];
  for (const [name, obj] of cache) {
    stats.push({
      name: name,
      games: obj.games,
      wins: obj.wins,
      draws: obj.draws,
      losses: obj.losses,
      winrate: Math.round((obj.wins / obj.games) * 100),
    });
  }

  return stats.sort((a, b) => b.games - a.games);
}
