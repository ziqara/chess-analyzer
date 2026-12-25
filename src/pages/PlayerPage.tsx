import { Link, useParams } from "react-router";
import { getLastMonthGames, getPlayerStats } from "../api/chessCom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { getOpeningStats } from "../utils/getOpeningStats";
import { OpeningsTable } from "../components/OpeningsTable";
import { PlayerHeader } from "../components/PlayerHeader";

export function PlayerPage() {
  const { nick = "" } = useParams();

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["games", nick],
    queryFn: () => getLastMonthGames(nick),
  });

  const { data: stats } = useQuery({
    queryKey: ["stats", nick],
    queryFn: () => getPlayerStats(nick),
  });

  if (isPending) return <p>Loading...</p>;

  if (axios.isAxiosError(error) && error.response?.status === 404) {
    return (
      <>
        <p>Unknown player</p>
        <Link to="/">Back</Link>
      </>
    );
  }

  if (isError)
    return (
      <>
        <p>Error</p>
        <Link to="/">Back</Link>
      </>
    );

  const openings = getOpeningStats(data, nick);
  return (
    <div>
      <PlayerHeader nick={nick} stats={stats} />
      <p>Games last month: {data.length}</p>
      <OpeningsTable openings={openings} />
    </div>
  );
}
