import { Anchor, Table } from "@mantine/core";
import type { Game } from "@/types/game";
import { getColor, getResult } from "@/utils/getResult";
import { IconArrowUpRight } from "@tabler/icons-react";

interface GamesTableProps {
  games: Game[];
  nick: string;
}

export function GamesTable({ games, nick }: GamesTableProps) {
  return (
    <Table
      striped
      highlightOnHover
      layout="fixed"
      ta="center"
      maw={700}
      mx="auto"
    >
      <Table.Thead>
        <Table.Tr>
          <Table.Th ta="center">Date</Table.Th>
          <Table.Th ta="center">Color</Table.Th>
          <Table.Th ta="center">Result</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {games.map((game) => (
          <Table.Tr key={game.url}>
            <Table.Td>
              {new Date(game.end_time * 1000).toLocaleDateString("en-GB")}
            </Table.Td>
            <Table.Td>{getColor(game, nick)}</Table.Td>
            <Table.Td>
              {getResult(game, nick)}{" "}
              <Anchor
                href={game.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Open game"
                inherit
              >
                <IconArrowUpRight stroke={2} size={18} />
              </Anchor>
            </Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
