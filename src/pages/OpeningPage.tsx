import { Link, useLocation, useParams } from "react-router";
import { usePlayerGames } from "../hooks/usePlayerGames";
import { getOpeningName } from "../utils/getOpeningName";
import { getWinrate } from "../utils/getWinrate";
import { GamesTable } from "../components/GamesTable";

export function OpeningPage() {
  const { nick = "", opening = "" } = useParams();

  const { state } = useLocation();

  const { data: games, isPending, isError } = usePlayerGames(nick);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error...</p>;

  const openingGames = games
    .filter((game) => getOpeningName(game.eco) === opening)
    .toReversed();

  return (
    <div>
      <h1>{opening}</h1>
      <p>{`${nick} · ${openingGames.length} games · ${getWinrate(openingGames, nick)}% wins`}</p>
      <Link to={`/player/${nick}${state?.search ?? ""}`}>Back</Link>
      <GamesTable games={openingGames} nick={nick} />
    </div>
  );
}
