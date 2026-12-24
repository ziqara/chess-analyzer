import axios from "axios";
import type { Game } from "../utils/getResult";

interface Archives {
  archives: string[];
}

interface Games {
  games: Game[];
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
