import { Link, useLocation } from "react-router";
import type { OpeningStats } from "../utils/getOpeningStats";

interface OpeningsTableProps {
  openings: OpeningStats[];
  nick: string;
}

export function OpeningsTable({ openings, nick }: OpeningsTableProps) {
  const { search } = useLocation();

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Games</th>
          <th>Wins</th>
          <th>Draws</th>
          <th>Losses</th>
          <th>Winrate</th>
        </tr>
      </thead>
      <tbody>
        {openings.map((opening) => (
          <tr key={opening.name}>
            <td>
              <Link
                to={`/player/${nick}/openings/${encodeURIComponent(opening.name)}`}
                state={{ search: search }}
              >
                {opening.name}
              </Link>
            </td>
            <td>{opening.games}</td>
            <td>{opening.wins}</td>
            <td>{opening.draws}</td>
            <td>{opening.losses}</td>
            <td>{opening.winrate}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
