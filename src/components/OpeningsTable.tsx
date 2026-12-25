import type { OpeningStats } from "../utils/getOpeningStats";

interface OpenningTableProps {
  openings: OpeningStats[];
}

export function OpeningsTable({ openings }: OpenningTableProps) {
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
            <td>{opening.name}</td>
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
