import type { Game } from "../types/game";
import { getResult } from "./getResult";

export function getWinrate(games: Game[], nick: string) {
  if (games.length === 0) return 0;
  const wins = games.filter((game) => getResult(game, nick) === "win");
  return Math.round((wins.length / games.length) * 100);
}
