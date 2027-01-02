import { Link, useLocation, useParams } from "react-router";
import { usePlayerGames } from "../hooks/usePlayerGames";
import { getOpeningName } from "../utils/getOpeningName";
import { getWinrate } from "../utils/getWinrate";
import { GamesTable } from "../components/GamesTable";
import { StatCard } from "../components/StatCard";
import { getResultCounts } from "../utils/getResultCounts";
import { Group, Title, Anchor } from "@mantine/core";
import { PageLoader } from "../components/PageLoader";
import { ErrorMessage } from "../components/ErrorMessage";

export function OpeningPage() {
  const { nick = "", opening = "" } = useParams();

  const { state } = useLocation();

  const { data: games, isPending, isError } = usePlayerGames(nick);

  if (isPending) return <PageLoader />;
  if (isError) return <ErrorMessage />;

  const openingGames = games
    .filter((game) => getOpeningName(game.eco) === opening)
    .toReversed();

  const resultCounts = getResultCounts(openingGames, nick);

  return (
    <>
      <Title ta="center" pb="lg">
        {opening}
      </Title>

      <Group justify="center" pb="lg">
        <Anchor component={Link} to={`/player/${nick}${state?.search ?? ""}`}>
          ← {nick}
        </Anchor>
      </Group>

      <Group justify="center" pb="lg">
        <StatCard label="Games" value={openingGames.length} />
        <StatCard label="Wins" value={resultCounts.wins} />
        <StatCard label="Draws" value={resultCounts.draws} />
        <StatCard label="Losses" value={resultCounts.losses} />
        <StatCard
          label="Winrate"
          value={`${getWinrate(openingGames, nick)}%`}
        />
      </Group>

      <GamesTable games={openingGames} nick={nick} />
    </>
  );
}
