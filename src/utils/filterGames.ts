import type { Game } from "../types/game";
import { getColor } from "./getResult";

export function filterGames(
  games: Game[],
  nick: string,
  color: string,
  time: string,
): Game[] {
  return games.filter((game) => {
    const colorMatches = color === "all" || getColor(game, nick) === color;
    const timeMatches = time === "all" || game.time_class === time;
    return colorMatches && timeMatches;
  });
}
