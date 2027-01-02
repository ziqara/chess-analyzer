import { Link, useLocation, useParams, useSearchParams } from "react-router";
import { usePlayerGames } from "@/hooks/usePlayerGames";
import { getOpeningName, UNKNOWN_OPENING } from "@/utils/getOpeningName";
import { getWinrate } from "@/utils/getWinrate";
import { GamesTable } from "@/components/openings/GamesTable";
import { StatCard } from "@/components/ui/StatCard";
import { getResultCounts } from "@/utils/getResultCounts";
import { Group, Title, Anchor } from "@mantine/core";
import { PageLoader } from "@/components/ui/PageLoader";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { filterGames } from "@/utils/filterGames";
import { IconLinkQuestion } from "@tabler/icons-react";

export function OpeningPage() {
  const { nick = "", opening = "" } = useParams();

  const { search } = useLocation();

  const [searchParams] = useSearchParams();

  const time = searchParams.get("time") ?? "all";

  const color = searchParams.get("color") ?? "all";

  const { data: games, isPending, isError } = usePlayerGames(nick);

  if (isPending) return <PageLoader />;
  if (isError) return <ErrorMessage />;

  const visibleGames = filterGames(games, nick, color, time);

  const openingGames = visibleGames
    .filter((game) => getOpeningName(game.eco) === opening)
    .toReversed();

  const resultCounts = getResultCounts(openingGames, nick);

  const openingUrl = `https://www.chess.com/openings/${opening.replaceAll(" ", "-")}`;

  return (
    <>
      <Title ta="center" pb="lg">
        {opening}{" "}
        {opening !== UNKNOWN_OPENING && (
          <Anchor
            href={openingUrl}
            aria-label="About this opening"
            target="_blank"
          >
            <IconLinkQuestion stroke={2} />
          </Anchor>
        )}
      </Title>

      <Group justify="center" pb="lg">
        <Anchor component={Link} to={`/player/${nick}${search}`}>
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
