import axios from "axios";
import type { Game } from "../utils/getResult";

interface Archives {
  archives: string[];
}

interface Games {
  games: Game[];
}

interface LastElo {
  last: { rating: number };
}
export interface PlayerStats {
  chess_rapid?: LastElo;
  chess_bullet?: LastElo;
  chess_blitz?: LastElo;
}

export async function getLastMonthGames(nick: string): Promise<Game[]> {
  const archivesResponse = await axios.get<Archives>(
    `https://api.chess.com/pub/player/${nick}/games/archives`,
  );
  const archive = archivesResponse.data.archives.at(-1);
  if (archive === undefined) return [];

  const gamesResponse = await axios.get<Games>(archive);
  const games = gamesResponse.data.games;
  return games;
}

export async function getPlayerStats(nick: string): Promise<PlayerStats> {
  const playerStatResponse = await axios.get<PlayerStats>(
    `https://api.chess.com/pub/player/${nick}/stats`,
  );
  const stats = playerStatResponse.data;
  return stats;
}
