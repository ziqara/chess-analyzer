import type { Game } from "../types/game";
import { getResult } from "./getResult";

export function getResultCounts(
  games: Game[],
  nick: string,
): { wins: number; draws: number; losses: number } {
  const counts = { wins: 0, draws: 0, losses: 0 };

  for (const game of games) {
    const res = getResult(game, nick);
    if (res === "win") {
      counts.wins++;
    } else if (res === "draw") {
      counts.draws++;
    } else {
      counts.losses++;
    }
  }

  return counts;
}
