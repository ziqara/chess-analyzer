import { Anchor, Table } from "@mantine/core";
import type { Game } from "../types/game";
import { getColor, getResult } from "../utils/getResult";

interface GamesTableProps {
  games: Game[];
  nick: string;
}

export function GamesTable({ games, nick }: GamesTableProps) {
  return (
    <Table striped highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Date</Table.Th>
          <Table.Th>Color</Table.Th>
          <Table.Th>Result</Table.Th>
          <Table.Th>Link</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {games.map((game) => (
          <Table.Tr key={game.url}>
            <Table.Td>
              {new Date(game.end_time * 1000).toLocaleDateString("en-GB")}
            </Table.Td>
            <Table.Td>{getColor(game, nick)}</Table.Td>
            <Table.Td>{getResult(game, nick)}</Table.Td>
            <Table.Td>
              <Anchor href={game.url} target="_blank" rel="noreferrer" inherit>
                open game
              </Anchor>
            </Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
