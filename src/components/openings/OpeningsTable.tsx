import { Link, useLocation } from "react-router";
import type { OpeningStats } from "@/types/opening";
import { Anchor, Table } from "@mantine/core";

interface OpeningsTableProps {
  openings: OpeningStats[];
  nick: string;
}

export function OpeningsTable({ openings, nick }: OpeningsTableProps) {
  const { search } = useLocation();

  return (
    <Table.ScrollContainer minWidth={500}>
      <Table striped highlightOnHover layout="fixed" ta="center">
        <Table.Thead>
          <Table.Tr>
            <Table.Th ta="center" w="35%">
              Name
            </Table.Th>
            <Table.Th ta="center">Games</Table.Th>
            <Table.Th ta="center">Wins</Table.Th>
            <Table.Th ta="center">Draws</Table.Th>
            <Table.Th ta="center">Losses</Table.Th>
            <Table.Th ta="center">Winrate</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {openings.map((opening) => (
            <Table.Tr key={opening.name}>
              <Table.Td>
                <Anchor
                  component={Link}
                  to={`/player/${nick}/openings/${encodeURIComponent(opening.name)}${search}`}
                  inherit
                >
                  {opening.name}
                </Anchor>
              </Table.Td>
              <Table.Td>{opening.games}</Table.Td>
              <Table.Td>{opening.wins}</Table.Td>
              <Table.Td>{opening.draws}</Table.Td>
              <Table.Td>{opening.losses}</Table.Td>
              <Table.Td>{opening.winrate}%</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
}
