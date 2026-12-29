import { Link, useParams, useSearchParams } from "react-router";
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
import { TimeButtons } from "../components/TimeButtons";

export function PlayerPage() {
  const { nick = "" } = useParams();

  const [searchParams, setSearchParams] = useSearchParams();

  const time = searchParams.get("time") ?? "all";
  const openingSearch = searchParams.get("q") ?? "";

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

  function changeParam(name: string, value: string) {
    const next = new URLSearchParams(searchParams); // копия текущих параметров
    if (value === "") {
      next.delete(name);
    } else {
      next.set(name, value);
    }
    setSearchParams(next, { replace: true });
  }

  const visibleGames = games.filter((game) => {
    const colorMatches =
      colorFilter === "all" || getColor(game, nick) === colorFilter;

    const timeMatches = time === "all" || game.time_class === time;

    return colorMatches && timeMatches;
  });

  const openings = getOpeningStats(visibleGames, nick);

  const visibleOpenings = openings.filter((opening) =>
    opening.name.toLowerCase().includes(openingSearch.toLowerCase()),
  );

  return (
    <div>
      <PlayerHeader nick={nick} stats={stats} />
      <p>
        Shown: {visibleGames.length} of {games.length}
      </p>
      <OpeningHighlights openings={openings} />
      <ColorButtons onChange={setColorFilter} />
      <TimeButtons
        onChange={(value) => changeParam("time", value === "all" ? "" : value)}
      />
      <label>
        Opening
        <input
          placeholder="e.g. Sicilian"
          type="search"
          value={openingSearch}
          onChange={(e) => changeParam("q", e.target.value)}
        />
      </label>

      {visibleOpenings.length === 0 ? (
        <p>No games for these filters</p>
      ) : (
        <OpeningsTable openings={visibleOpenings} nick={nick} />
      )}
    </div>
  );
}
