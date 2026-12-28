import { Link, useParams } from "react-router";
import { usePlayerGames } from "../hooks/usePlayerGames";
import { getOpeningName } from "../utils/getOpeningName";
import { getColor, getResult } from "../utils/getResult";
import { getWinrate } from "../utils/getWinrate";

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
      <p>{`${nick} · ${openingGames.length} games · ${getWinrate(games, nick)}% wins`}</p>
      <Link to={`/player/${nick}`}>Back</Link>
      <ul>
        {openingGames
          .map((game) => (
            <li key={game.url}>
              <p>
                {new Date(game.end_time * 1000).toLocaleDateString()}{" "}
                {getColor(game, nick)} {getResult(game, nick)}{" "}
                <a href={game.url} target="_blank" rel="noreferrer">
                  open game
                </a>
              </p>
            </li>
          ))
          .toReversed()}
      </ul>
    </div>
  );
}
