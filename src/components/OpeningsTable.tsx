import { Link, useLocation } from "react-router";
import type { OpeningStats } from "../types/opening";
import { Anchor, Table } from "@mantine/core";

interface OpeningsTableProps {
  openings: OpeningStats[];
  nick: string;
}

export function OpeningsTable({ openings, nick }: OpeningsTableProps) {
  const { search } = useLocation();

  return (
    <Table.ScrollContainer minWidth={500}>
      <Table striped highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Name</Table.Th>
            <Table.Th>Games</Table.Th>
            <Table.Th>Wins</Table.Th>
            <Table.Th>Draws</Table.Th>
            <Table.Th>Losses</Table.Th>
            <Table.Th>Winrate</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {openings.map((opening) => (
            <Table.Tr key={opening.name}>
              <Table.Td>
                <Anchor
                  component={Link}
                  to={`/player/${nick}/openings/${encodeURIComponent(opening.name)}`}
                  state={{ search: search }}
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
