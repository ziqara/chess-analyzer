import type { PlayerStats } from "../api/chessCom";

interface PlayerHeaderProps {
  nick: string;
  stats?: PlayerStats;
}

export function PlayerHeader({ nick, stats }: PlayerHeaderProps) {
  const playerUrl = `https://www.chess.com/member/${nick}`;
  return (
    <header>
      <h1 className="playerNick">
        <a href={playerUrl} target="_blank">
          {nick}
        </a>
      </h1>

      <div className="playerEloStats">
        <ul>
          <li>Rapid {stats?.chess_rapid?.last.rating ?? "-"}</li>
          <li>Bullet {stats?.chess_bullet?.last.rating ?? "-"}</li>
          <li>Blitz {stats?.chess_blitz?.last.rating ?? "-"}</li>
        </ul>
      </div>
    </header>
  );
}
