import { Link, useParams } from "react-router";
import axios from "axios";
import { getOpeningStats } from "../utils/getOpeningStats";
import { OpeningsTable } from "../components/OpeningsTable";
import { PlayerHeader } from "../components/PlayerHeader";
import { usePlayerStats } from "../hooks/usePlayerStats";
import { usePlayerGames } from "../hooks/usePlayerGames";
import { useState } from "react";
import { getColor } from "../utils/getResult";
import { ColorButtons, type ColorFilter } from "../components/ColorButtons";
import { OpeningHighlights } from "../components/OpeningHighlights";

export function PlayerPage() {
  const { nick = "" } = useParams();

  const [colorFilter, setColorFilter] = useState<ColorFilter>("all");

  const { data: games, isPending, isError, error } = usePlayerGames(nick);
  const { data: stats } = usePlayerStats(nick);

  if (isPending) return <p>Loading...</p>;

  if (isError) {
    const isUnknownPlayer =
      axios.isAxiosError(error) && error.response?.status === 404;
    return (
      <>
        <p>
          {isUnknownPlayer
            ? "Unknown player"
            : "Could not load games. Try again later."}
        </p>
        <Link to="/">Back</Link>
      </>
    );
  }

  const visibleGames = games.filter(
    (game) => colorFilter === "all" || getColor(game, nick) === colorFilter,
  );

  const openings = getOpeningStats(visibleGames, nick);

  return (
    <div>
      <PlayerHeader nick={nick} stats={stats} />
      <p>Last games: {games.length}</p>
      <OpeningHighlights openings={openings} />
      <ColorButtons onChange={setColorFilter} />
      {colorFilter !== "all" && (
        <p>
          For {colorFilter}: {visibleGames.length}
        </p>
      )}
      <OpeningsTable openings={openings} />
    </div>
  );
}
