import { Link, useParams } from "react-router";
import { usePlayerGames } from "../hooks/usePlayerGames";
import { getOpeningName } from "../utils/getOpeningName";

export function OpeningPage() {
  const { nick = "", opening = "" } = useParams();
  const { data: games, isPending, isError } = usePlayerGames(nick);

  if (isPending) return <h1>Loading...</h1>;
  if (isError) return <h1>Error...</h1>;

  const openingGames = games.filter(
    (game) => getOpeningName(game.eco) === opening,
  );

  return (
    <div>
      <h1>{opening}</h1>
      <p>
        {nick} {openingGames.length}
      </p>
      <Link to={`/player/${nick}`}>Back</Link>
    </div>
  );
}
