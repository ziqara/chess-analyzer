import { Link, useParams } from "react-router";
import { getLastMonthGames } from "../api/chessCom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { getOpeningStats } from "../utils/getOpeningStats";
import { OpeningsTable } from "../components/OpeningsTable";

export function PlayerPage() {
  const { nick = "" } = useParams();
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["games", nick],
    queryFn: () => getLastMonthGames(nick),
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

  const playerUrl = `https://www.chess.com/member/${nick}`;
  const openings = getOpeningStats(data, nick);
  return (
    <>
      <h1>
        <a href={playerUrl} target="_blank">
          {nick}
        </a>
      </h1>
      <p>Games last month: {data.length}</p>
      <OpeningsTable openings={openings} />
    </>
  );
}
