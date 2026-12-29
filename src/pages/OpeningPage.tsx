import { Link, useParams } from "react-router";
import { usePlayerGames } from "../hooks/usePlayerGames";
import { getOpeningName } from "../utils/getOpeningName";
import { getWinrate } from "../utils/getWinrate";
import { GamesTable } from "../components/GamesTable";

export function OpeningPage() {
  const { nick = "", opening = "" } = useParams();
  const { data: games, isPending, isError } = usePlayerGames(nick);

  if (isPending) return <h1>Loading...</h1>;
  if (isError) return <h1>Error...</h1>;

  const openingGames = games
    .filter((game) => getOpeningName(game.eco) === opening)
    .toReversed();

  return (
    <div>
      <h1>{opening}</h1>
      <p>{`${nick} · ${openingGames.length} games · ${getWinrate(openingGames, nick)}% wins`}</p>
      <Link to={`/player/${nick}`}>Back</Link>
      <GamesTable games={openingGames} nick={nick} />
    </div>
  );
}
