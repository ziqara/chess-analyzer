import type { Game } from "../types/game";
import { getColor, getResult } from "../utils/getResult";

interface GamesTableProps {
  games: Game[];
  nick: string;
}

export function GamesTable({ games, nick }: GamesTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Color</th>
          <th>Result</th>
          <th>Link</th>
        </tr>
      </thead>
      <tbody>
        {games.map((game) => (
          <tr key={game.url}>
            <td>
              {new Date(game.end_time * 1000).toLocaleDateString("en-GB")}
            </td>
            <td>{getColor(game, nick)}</td>
            <td>{getResult(game, nick)}</td>
            <td>
              <a href={game.url} target="_blank" rel="noreferrer">
                open game
              </a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
