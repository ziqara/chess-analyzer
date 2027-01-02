import { Anchor, Group, Title } from "@mantine/core";
import type { PlayerStats } from "@/types/player";
import { StatCard } from "@/components/ui/StatCard";

interface PlayerHeaderProps {
  nick: string;
  stats?: PlayerStats;
}

export function PlayerHeader({ nick, stats }: PlayerHeaderProps) {
  const playerUrl = `https://www.chess.com/member/${nick}`;
  return (
    <header>
      <Title order={1} py="md" ta="center">
        <Anchor href={playerUrl} target="_blank" inherit>
          {nick}
        </Anchor>
      </Title>

      <Group justify="center">
        <StatCard label="Rapid" value={stats?.chess_rapid?.last.rating} />
        <StatCard label="Blitz" value={stats?.chess_blitz?.last.rating} />
        <StatCard label="Bullet" value={stats?.chess_bullet?.last.rating} />
      </Group>
    </header>
  );
}
