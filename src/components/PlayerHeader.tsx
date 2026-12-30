import { Group } from "@mantine/core";
import type { PlayerStats } from "../types/player";
import { RatingCard } from "./RatingCard";

interface PlayerHeaderProps {
  nick: string;
  stats?: PlayerStats;
}

export function PlayerHeader({ nick, stats }: PlayerHeaderProps) {
  const playerUrl = `https://www.chess.com/member/${nick}`;
  return (
    <header>
      <h1>
        <a href={playerUrl} target="_blank">
          {nick}
        </a>
      </h1>

      <Group>
        <RatingCard label="Rapid" rating={stats?.chess_rapid?.last.rating} />
        <RatingCard label="Blitz" rating={stats?.chess_blitz?.last.rating} />
        <RatingCard label="Bullet" rating={stats?.chess_bullet?.last.rating} />
      </Group>
    </header>
  );
}
