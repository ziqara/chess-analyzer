import { Link, useParams } from "react-router";
import axios from "axios";
import { getOpeningStats } from "../utils/getOpeningStats";
import { OpeningsTable } from "../components/OpeningsTable";
import { PlayerHeader } from "../components/PlayerHeader";
import { usePlayerStats } from "../hooks/usePlayerStats";
import { usePlayerGames } from "../hooks/usePlayerGames";

export function PlayerPage() {
  const { nick = "" } = useParams();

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

  const openings = getOpeningStats(games, nick);

  return (
    <div>
      <PlayerHeader nick={nick} stats={stats} />
      <p>Games last month: {games.length}</p>
      <OpeningsTable openings={openings} />
    </div>
  );
}
