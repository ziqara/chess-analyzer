import axios from "axios";
import type { Game, Games } from "../types/game";
import type { PlayerStats } from "../types/player";

interface Archives {
  archives: string[];
}

export async function getPlayerStats(nick: string): Promise<PlayerStats> {
  const playerStatResponse = await axios.get<PlayerStats>(
    `https://api.chess.com/pub/player/${nick}/stats`,
  );
  const stats = playerStatResponse.data;
  return stats;
}

const GAMES_LIMIT = 200;

export async function getLastGames(nick: string): Promise<Game[]> {
  const archivesResponse = await axios.get<Archives>(
    `https://api.chess.com/pub/player/${nick}/games/archives`,
  );
  const archives = archivesResponse.data.archives;

  let games: Game[] = [];

  // от последнего индекса до 0
  for (let i = archives.length - 1; i >= 0; i--) {
    const response = await axios.get<Games>(archives[i]); // ссылка на этот месяц

    // старый месяц ставим ПЕРЕД тем, что уже набрали
    games = [...response.data.games, ...games];

    if (games.length >= GAMES_LIMIT) break;
  }

  return games.slice(-GAMES_LIMIT);
}
