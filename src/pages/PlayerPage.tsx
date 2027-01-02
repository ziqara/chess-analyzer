import { Link, useParams, useSearchParams } from "react-router";
import axios from "axios";
import { getOpeningStats } from "@/utils/getOpeningStats";
import { OpeningsTable } from "@/components/openings/OpeningsTable";
import { PlayerHeader } from "@/components/player/PlayerHeader";
import { usePlayerStats } from "@/hooks/usePlayerStats";
import { usePlayerGames } from "@/hooks/usePlayerGames";
import { ColorButtons } from "@/components/player/ColorButtons";
import { OpeningHighlights } from "@/components/openings/OpeningHighlights";
import { TimeButtons } from "@/components/player/TimeButtons";
import { Anchor, Group, Input, Stack, TextInput, Text } from "@mantine/core";
import { PageLoader } from "@/components/ui/PageLoader";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { filterGames } from "@/utils/filterGames";

export function PlayerPage() {
  const { nick = "" } = useParams();

  const [searchParams, setSearchParams] = useSearchParams();

  const time = searchParams.get("time") ?? "all";
  const openingSearch = searchParams.get("q") ?? "";

  const color = searchParams.get("color") ?? "all";

  const { data: games, isPending, isError, error } = usePlayerGames(nick);
  const { data: stats } = usePlayerStats(nick);

  if (isPending) return <PageLoader />;

  if (isError) {
    const isUnknownPlayer =
      axios.isAxiosError(error) && error.response?.status === 404;
    return (
      <>
        <ErrorMessage
          message={isUnknownPlayer ? "Unknown player" : undefined}
        />
        <Anchor component={Link} to="/">
          ← Back
        </Anchor>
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

  const visibleGames = filterGames(games, nick, color, time);

  const openings = getOpeningStats(visibleGames, nick);

  const visibleOpenings = openings.filter((opening) =>
    opening.name.toLowerCase().includes(openingSearch.toLowerCase()),
  );

  return (
    <div>
      <PlayerHeader nick={nick} stats={stats} />
      <Text ta="center" c="dimmed" my="md">
        Shown: {visibleGames.length} of {games.length}
      </Text>
      <Stack>
        <OpeningHighlights openings={openings} />

        <Group justify="center" py="lg">
          <ColorButtons
            value={color}
            onChange={(value) =>
              changeParam("color", value === "all" ? "" : value)
            }
          />
          <TimeButtons
            value={time}
            onChange={(value) =>
              changeParam("time", value === "all" ? "" : value)
            }
          />
        </Group>

        <TextInput
          label="Opening"
          placeholder="e.g. Sicilian"
          rightSection={
            openingSearch !== "" && (
              <Input.ClearButton
                aria-label="Clear"
                onClick={() => changeParam("q", "")}
              />
            )
          }
          value={openingSearch}
          onChange={(e) => changeParam("q", e.target.value)}
        />

        {visibleOpenings.length === 0 ? (
          <p>No games for these filters</p>
        ) : (
          <OpeningsTable openings={visibleOpenings} nick={nick} />
        )}
      </Stack>
    </div>
  );
}
